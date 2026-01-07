import { NextRequest, NextResponse } from 'next/server';

const PISTON_API = 'https://emkc.org/api/v2/piston';

const LANGUAGE_MAP: Record<string, { language: string; version: string }> = {
  python: { language: 'python', version: '3.10.0' },
  javascript: { language: 'javascript', version: '18.15.0' },
};

export async function POST(request: NextRequest) {
  try {
    const { code, language, testCases, stdin } = await request.json();

    const langConfig = LANGUAGE_MAP[language];
    if (!langConfig) {
      return NextResponse.json(
        { success: false, error: '지원하지 않는 언어입니다.' },
        { status: 400 }
      );
    }

    // 테스트 케이스가 있는 경우
    if (testCases && testCases.length > 0) {
      const testResults = [];
      let allPassed = true;

      for (const testCase of testCases) {
        const response = await fetch(`${PISTON_API}/execute`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            language: langConfig.language,
            version: langConfig.version,
            files: [{ content: code }],
            stdin: testCase.input,
          }),
        });

        const result = await response.json();
        const actualOutput = (result.run?.output || '').trim();
        const expectedOutput = testCase.expected.trim();
        const passed = actualOutput === expectedOutput;

        if (!passed) allPassed = false;

        testResults.push({
          passed,
          input: testCase.input,
          expected: expectedOutput,
          actual: actualOutput,
          hidden: testCase.hidden || false,
        });
      }

      const passedCount = testResults.filter((r) => r.passed).length;

      return NextResponse.json({
        success: allPassed,
        output: `테스트 결과: ${passedCount}/${testResults.length} 통과`,
        testResults,
        score: Math.round((passedCount / testResults.length) * 100),
      });
    }

    // 단순 실행
    const response = await fetch(`${PISTON_API}/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: langConfig.language,
        version: langConfig.version,
        files: [{ content: code }],
        stdin: stdin || '',
      }),
    });

    const result = await response.json();

    if (result.run?.stderr) {
      return NextResponse.json({
        success: false,
        output: '',
        error: result.run.stderr,
      });
    }

    return NextResponse.json({
      success: true,
      output: result.run?.output || '',
      executionTime: result.run?.time,
    });
  } catch (error: unknown) {
    console.error('Code execution error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : '코드 실행 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
