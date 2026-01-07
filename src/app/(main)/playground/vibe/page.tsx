'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MonacoEditor } from '@/components/editors/MonacoEditor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import {
  Sparkles,
  Send,
  Play,
  Copy,
  Download,
  Loader2,
  Wand2,
  MessageSquare,
  Code,
  Terminal,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function VibePlaygroundPage() {
  const { user } = useAuth();
  const [language, setLanguage] = useState<'python' | 'javascript'>('python');
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState('');
  const [explanation, setExplanation] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const generateCode = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setCode('');
    setExplanation('');
    setOutput('');

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          language,
          grade: user?.grade || 5,
        }),
      });

      const result = await response.json();
      setCode(result.code || '');
      setExplanation(result.explanation || '');
    } catch {
      setExplanation('❌ 코드 생성 중 오류가 발생했습니다.');
    } finally {
      setIsGenerating(false);
    }
  };

  const runCode = async () => {
    if (!code.trim()) return;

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
    } catch {
      setOutput('❌ 코드 실행 중 오류가 발생했습니다.');
    } finally {
      setIsRunning(false);
    }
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
    a.download = `ai-generated.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const examplePrompts = [
    '1부터 10까지 더하는 프로그램 만들어줘',
    '구구단 출력하는 코드 작성해줘',
    '간단한 가위바위보 게임 만들어줘',
    '별 모양 피라미드 출력해줘',
  ];

  return (
    <div className="h-full flex flex-col">
      {/* 헤더 */}
      <div className="bg-gradient-to-r from-primary-600/20 to-pink-600/20 border-b border-primary-500/30 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-500/20 rounded-lg">
              <Sparkles className="w-6 h-6 text-primary-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AI 바이브 코딩</h1>
              <p className="text-sm text-gray-400">
                원하는 것을 말하면 AI가 코드를 작성해줘요! ✨
              </p>
            </div>
          </div>
          <Select
            value={language}
            onValueChange={(v: 'python' | 'javascript') => setLanguage(v)}
          >
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="python">🐍 Python</SelectItem>
              <SelectItem value="javascript">💛 JavaScript</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 메인 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 왼쪽: 프롬프트 & 코드 */}
        <div className="flex-1 flex flex-col">
          {/* 프롬프트 입력 */}
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center gap-3 mb-3">
              <Wand2 className="w-5 h-5 text-primary-400" />
              <span className="font-medium text-white">무엇을 만들고 싶나요?</span>
            </div>
            <div className="flex gap-3">
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="예: 1부터 100까지 숫자 중 짝수만 출력하는 프로그램"
                className="flex-1"
                onKeyPress={(e) => e.key === 'Enter' && generateCode()}
              />
              <Button onClick={generateCode} disabled={isGenerating || !prompt.trim()}>
                {isGenerating ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                생성하기
              </Button>
            </div>

            {/* 예시 프롬프트 */}
            <div className="mt-3 flex flex-wrap gap-2">
              {examplePrompts.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setPrompt(example)}
                  className="px-3 py-1 text-xs bg-gray-700/50 text-gray-400 rounded-full hover:bg-gray-700 hover:text-white transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {/* 생성된 코드 */}
          <div className="flex-1 flex flex-col">
            <div className="p-3 border-b border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-green-400" />
                <span className="font-medium text-white">생성된 코드</span>
              </div>
              {code && (
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={copyCode}>
                    <Copy className="w-4 h-4 mr-1" />
                    복사
                  </Button>
                  <Button variant="ghost" size="sm" onClick={downloadCode}>
                    <Download className="w-4 h-4 mr-1" />
                    저장
                  </Button>
                </div>
              )}
            </div>
            <div className="flex-1 p-4">
              {code ? (
                <MonacoEditor
                  language={language}
                  value={code}
                  onChange={setCode}
                  height="100%"
                />
              ) : (
                <div className="h-full flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>원하는 것을 입력하면</p>
                    <p>AI가 코드를 생성해줄 거예요!</p>
                  </div>
                </div>
              )}
            </div>
            {code && (
              <div className="p-4 border-t border-gray-700">
                <Button onClick={runCode} disabled={isRunning}>
                  {isRunning ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Play className="w-4 h-4 mr-2" />
                  )}
                  실행하기
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* 오른쪽: 설명 & 출력 */}
        <div className="w-96 flex flex-col bg-gray-800/30 border-l border-gray-700">
          {/* AI 설명 */}
          <div className="flex-1 flex flex-col border-b border-gray-700">
            <div className="p-3 border-b border-gray-700 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary-400" />
              <span className="font-medium text-white">AI 설명</span>
            </div>
            <div className="flex-1 p-4 overflow-auto">
              {explanation ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="prose prose-invert prose-sm max-w-none"
                >
                  <ReactMarkdown>{explanation}</ReactMarkdown>
                </motion.div>
              ) : (
                <p className="text-sm text-gray-500">
                  코드가 생성되면 AI가 설명해줄 거예요! 📚
                </p>
              )}
            </div>
          </div>

          {/* 출력 */}
          <div className="h-48 flex flex-col">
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
        </div>
      </div>
    </div>
  );
}
