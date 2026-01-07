import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const getGradePrompt = (grade: number): string => {
  if (grade <= 2) return '초등학교 1-2학년 학생에게 동화책 읽어주듯이 아주 쉽게';
  if (grade <= 4) return '초등학교 3-4학년 학생에게 쉽고 재미있게';
  if (grade <= 6) return '초등학교 5-6학년 학생에게 친근하게';
  if (grade <= 9) return '중학생에게 논리적으로';
  return '고등학생에게 전문적으로';
};

export async function POST(request: NextRequest) {
  try {
    const { code, problem, language, grade, errorMessage } = await request.json();

    if (!code || !problem || !language || !grade) {
      return NextResponse.json(
        { error: '필수 파라미터가 누락되었습니다.' },
        { status: 400 }
      );
    }

    const gradePrompt = getGradePrompt(grade);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `당신은 친절한 코딩 선생님입니다. ${gradePrompt} 힌트를 제공해주세요.

규칙:
1. 정답을 직접 알려주지 마세요.
2. 스스로 생각할 수 있도록 유도하는 질문을 해주세요.
3. 한글로 답변해주세요.
4. 간단하고 짧게 답변해주세요 (3문장 이내).
5. 이모지를 적절히 사용해주세요.

문제: ${problem}

학생의 코드:
\`\`\`${language}
${code}
\`\`\`

${errorMessage ? `에러 메시지: ${errorMessage}` : ''}

힌트를 주세요.`;

    const result = await model.generateContent(prompt);
    const hint = result.response.text();

    return NextResponse.json({ hint });
  } catch (error: unknown) {
    console.error('AI hint error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '힌트 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
