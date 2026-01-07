import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const geminiPro = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
export const geminiFlash = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export const getGradePrompt = (grade: number): string => {
  if (grade <= 2) return '초등학교 1-2학년 학생에게 동화책 읽어주듯이 아주 쉽게';
  if (grade <= 4) return '초등학교 3-4학년 학생에게 쉽고 재미있게';
  if (grade <= 6) return '초등학교 5-6학년 학생에게 친근하게';
  if (grade <= 9) return '중학생에게 논리적으로';
  return '고등학생에게 전문적으로';
};

export async function generateHint(
  code: string,
  problem: string,
  language: string,
  grade: number,
  errorMessage?: string
): Promise<string> {
  const gradePrompt = getGradePrompt(grade);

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

  const result = await geminiFlash.generateContent(prompt);
  return result.response.text();
}

export async function generateCode(
  prompt: string,
  language: string,
  grade: number
): Promise<{ code: string; explanation: string }> {
  const gradePrompt = getGradePrompt(grade);

  const systemPrompt = `당신은 친절한 코딩 선생님입니다. ${gradePrompt} 코드를 작성하고 설명해주세요.

규칙:
1. ${language === 'python' ? 'Python' : 'JavaScript'} 코드만 작성합니다.
2. 코드는 간단하고 이해하기 쉬워야 합니다.
3. 모든 설명은 한국어로 합니다.
4. 학년에 맞는 쉬운 용어를 사용합니다.
5. 코드에 한글 주석을 꼭 달아주세요.

응답 형식:
먼저 코드를 설명하고, 그 다음 \`\`\`${language} 블록 안에 코드를 작성하세요.

학생의 요청: ${prompt}`;

  const result = await geminiPro.generateContent(systemPrompt);
  const text = result.response.text();

  const codeMatch = text.match(/```(?:python|javascript|js)?\n([\s\S]*?)```/);
  const code = codeMatch ? codeMatch[1].trim() : '';
  const explanation = text.replace(/```(?:python|javascript|js)?\n[\s\S]*?```/g, '').trim();

  return { code, explanation };
}

export async function explainCode(
  code: string,
  language: string,
  grade: number
): Promise<string> {
  const gradePrompt = getGradePrompt(grade);

  const prompt = `당신은 친절한 코딩 선생님입니다. ${gradePrompt} 코드를 설명해주세요.

규칙:
1. 한글로 설명해주세요.
2. 비유와 예시를 많이 사용해주세요.
3. 한 줄씩 차근차근 설명해주세요.
4. 어려운 용어는 쉬운 말로 바꿔주세요.
5. 이모지를 적절히 사용해주세요.

다음 ${language} 코드를 설명해주세요:
\`\`\`${language}
${code}
\`\`\``;

  const result = await geminiFlash.generateContent(prompt);
  return result.response.text();
}

export async function generateQuiz(
  topic: string,
  grade: number,
  count: number = 5
): Promise<{ question: string; options: string[]; correctIndex: number; explanation: string }[]> {
  const gradePrompt = getGradePrompt(grade);

  const prompt = `${gradePrompt} "${topic}" 주제에 대한 객관식 퀴즈 ${count}개를 만들어주세요.

JSON 형식으로 응답해주세요:
[
  {
    "question": "문제 내용",
    "options": ["선택지1", "선택지2", "선택지3", "선택지4"],
    "correctIndex": 0,
    "explanation": "정답 설명"
  }
]

JSON만 응답하세요.`;

  const result = await geminiFlash.generateContent(prompt);
  const text = result.response.text();

  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch {
    console.error('Quiz parse error');
  }

  return [];
}
