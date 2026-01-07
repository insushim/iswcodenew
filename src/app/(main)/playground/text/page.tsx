'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MonacoEditor } from '@/components/editors/MonacoEditor';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import {
  Play,
  Lightbulb,
  RotateCcw,
  Copy,
  Download,
  Sparkles,
  Terminal,
  Loader2,
} from 'lucide-react';

const INITIAL_CODE = {
  python: `# 파이썬 코드를 작성해보세요!
print("안녕하세요! 🚀")

# 변수 사용하기
name = "코딩 마스터"
print(f"환영합니다, {name}님!")

# 반복문 예제
for i in range(1, 6):
    print(f"레벨 {i} 도전!")
`,
  javascript: `// JavaScript 코드를 작성해보세요!
console.log("안녕하세요! 🚀");

// 변수 사용하기
const name = "코딩 마스터";
console.log(\`환영합니다, \${name}님!\`);

// 반복문 예제
for (let i = 1; i <= 5; i++) {
    console.log(\`레벨 \${i} 도전!\`);
}
`,
};

export default function TextPlaygroundPage() {
  const { user } = useAuth();
  const [language, setLanguage] = useState<'python' | 'javascript'>('python');
  const [code, setCode] = useState(INITIAL_CODE.python);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isGettingHint, setIsGettingHint] = useState(false);
  const [hint, setHint] = useState('');

  const handleLanguageChange = (lang: 'python' | 'javascript') => {
    setLanguage(lang);
    setCode(INITIAL_CODE[lang]);
    setOutput('');
    setHint('');
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput('실행 중...');

    try {
      const response = await fetch('/api/code/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language }),
      });

      const result = await response.json();

      if (result.success) {
        setOutput(result.output || '(출력 없음)');
      } else {
        setOutput(`❌ 에러:\n${result.error}`);
      }
    } catch (error) {
      setOutput('❌ 코드 실행 중 오류가 발생했습니다.');
    } finally {
      setIsRunning(false);
    }
  };

  const getHint = async () => {
    setIsGettingHint(true);

    try {
      const response = await fetch('/api/ai/hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          problem: '자유 코딩 연습',
          language,
          grade: user?.grade || 5,
        }),
      });

      const result = await response.json();
      setHint(result.hint || '힌트를 가져올 수 없습니다.');
    } catch {
      setHint('힌트를 가져오는 중 오류가 발생했습니다.');
    } finally {
      setIsGettingHint(false);
    }
  };

  const resetCode = () => {
    setCode(INITIAL_CODE[language]);
    setOutput('');
    setHint('');
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
  };

  const downloadCode = () => {
    const ext = language === 'python' ? 'py' : 'js';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `my-code.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col">
      {/* 헤더 */}
      <div className="bg-gray-800/50 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Terminal className="w-6 h-6 text-primary-400" />
              텍스트 코딩 플레이그라운드
            </h1>
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="python">🐍 Python</SelectItem>
                <SelectItem value="javascript">💛 JavaScript</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={copyCode}>
              <Copy className="w-4 h-4 mr-1" />
              복사
            </Button>
            <Button variant="outline" size="sm" onClick={downloadCode}>
              <Download className="w-4 h-4 mr-1" />
              저장
            </Button>
            <Button variant="outline" size="sm" onClick={resetCode}>
              <RotateCcw className="w-4 h-4 mr-1" />
              초기화
            </Button>
          </div>
        </div>
      </div>

      {/* 메인 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 에디터 */}
        <div className="flex-1 flex flex-col border-r border-gray-700">
          <div className="flex-1 p-4">
            <MonacoEditor
              language={language}
              value={code}
              onChange={setCode}
              height="100%"
            />
          </div>
          <div className="p-4 border-t border-gray-700 flex items-center gap-3">
            <Button onClick={runCode} disabled={isRunning}>
              {isRunning ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Play className="w-4 h-4 mr-2" />
              )}
              실행하기
            </Button>
            <Button
              variant="secondary"
              onClick={getHint}
              disabled={isGettingHint}
            >
              {isGettingHint ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Lightbulb className="w-4 h-4 mr-2" />
              )}
              AI 힌트
            </Button>
          </div>
        </div>

        {/* 출력 & 힌트 */}
        <div className="w-96 flex flex-col bg-gray-800/30">
          {/* 출력 */}
          <div className="flex-1 flex flex-col border-b border-gray-700">
            <div className="p-3 border-b border-gray-700 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-green-400" />
              <span className="font-medium text-white">출력</span>
            </div>
            <div className="flex-1 p-4 overflow-auto">
              <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap">
                {output || '▶ 코드를 실행하면 결과가 여기에 표시됩니다.'}
              </pre>
            </div>
          </div>

          {/* AI 힌트 */}
          <div className="h-48 flex flex-col">
            <div className="p-3 border-b border-gray-700 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="font-medium text-white">AI 힌트</span>
            </div>
            <div className="flex-1 p-4 overflow-auto">
              {hint ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-gray-300"
                >
                  {hint}
                </motion.p>
              ) : (
                <p className="text-sm text-gray-500">
                  💡 도움이 필요하면 &apos;AI 힌트&apos; 버튼을 눌러보세요!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
