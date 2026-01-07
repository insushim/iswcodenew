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
    const { prompt, language, grade } = await request.json();

    if (!prompt || !language || !grade) {
      return NextResponse.json(
        { error: '필수 파라미터가 누락되었습니다.' },
        { status: 400 }
      );
    }

    const gradePrompt = getGradePrompt(grade);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

    const systemPrompt = `당신은 친절한 코딩 선생님입니다. ${gradePrompt} 코드를 작성하고 설명해주세요.

규칙:
1. ${language === 'python' ? 'Python' : 'JavaScript'} 코드만 작성합니다.
2. 코드는 간단하고 이해하기 쉬워야 합니다.
3. 모든 설명은 한국어로 합니다.
4. 학년에 맞는 쉬운 용어를 사용합니다.
5. 코드에 한글 주석을 꼭 달아주세요.
6. 이모지를 사용해서 친근하게 설명해주세요.

응답 형식:
먼저 코드가 무엇을 하는지 간단히 설명하고, 그 다음 \`\`\`${language} 블록 안에 코드를 작성하세요.
코드 블록 다음에 각 줄이 무엇을 하는지 설명해주세요.

학생의 요청: ${prompt}`;

    const result = await model.generateContent(systemPrompt);
    const text = result.response.text();

    const codeMatch = text.match(/```(?:python|javascript|js)?\n([\s\S]*?)```/);
    const code = codeMatch ? codeMatch[1].trim() : '';
    const explanation = text.replace(/```(?:python|javascript|js)?\n[\s\S]*?```/g, '').trim();

    return NextResponse.json({ code, explanation });
  } catch (error: unknown) {
    console.error('AI generate error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '코드 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
