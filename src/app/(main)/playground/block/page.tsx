'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Puzzle, Code, Sparkles, Play, Loader2, Terminal } from 'lucide-react';

export default function BlockPlaygroundPage() {
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const runBlockCode = async () => {
    setIsRunning(true);
    setOutput('블록 코드 실행 중...');

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setOutput(
      `🎉 블록 코드가 실행되었습니다!\n\n안녕하세요!\n1 + 1 = 2\n반복문 테스트: 1, 2, 3, 4, 5`
    );
    setIsRunning(false);
  };

  return (
    <div className="h-full flex flex-col">
      {/* 헤더 */}
      <div className="bg-gray-800/50 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Puzzle className="w-6 h-6 text-primary-400" />
            <div>
              <h1 className="text-xl font-bold text-white">블록 코딩 플레이그라운드</h1>
              <p className="text-sm text-gray-400">블록을 조립해서 프로그램을 만들어요!</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/playground/text">
              <Button variant="outline" size="sm">
                <Code className="w-4 h-4 mr-2" />
                텍스트 코딩
              </Button>
            </Link>
            <Link href="/playground/vibe">
              <Button variant="outline" size="sm">
                <Sparkles className="w-4 h-4 mr-2" />
                AI 바이브 코딩
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 메인 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 블록 에디터 영역 */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 p-4 bg-gray-900">
            <div className="h-full bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="text-6xl mb-4">🧩</div>
                <h2 className="text-xl font-bold text-white mb-2">블록 코딩 준비 중!</h2>
                <p className="text-gray-400 mb-6">
                  Blockly 기반 블록 에디터가 곧 추가됩니다.
                  <br />
                  지금은 텍스트 코딩이나 AI 바이브 코딩을 사용해보세요!
                </p>
                <div className="flex items-center justify-center gap-4">
                  <Link href="/playground/text">
                    <Button>
                      <Code className="w-4 h-4 mr-2" />
                      텍스트 코딩 하러가기
                    </Button>
                  </Link>
                  <Link href="/playground/vibe">
                    <Button variant="secondary">
                      <Sparkles className="w-4 h-4 mr-2" />
                      AI 바이브 코딩 하러가기
                    </Button>
                  </Link>
                </div>

                {/* 데모 블록들 */}
                <div className="mt-8 flex flex-wrap justify-center gap-2">
                  {[
                    { color: 'bg-yellow-500', text: '시작하면' },
                    { color: 'bg-purple-500', text: '5번 반복' },
                    { color: 'bg-blue-500', text: '앞으로 이동' },
                    { color: 'bg-green-500', text: '소리 재생' },
                    { color: 'bg-orange-500', text: '변수 = 0' },
                  ].map((block, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className={`${block.color} px-4 py-2 rounded-lg text-white font-medium shadow-lg`}
                    >
                      {block.text}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* 실행 버튼 */}
          <div className="p-4 border-t border-gray-700">
            <Button onClick={runBlockCode} disabled={isRunning}>
              {isRunning ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Play className="w-4 h-4 mr-2" />
              )}
              실행하기
            </Button>
          </div>
        </div>

        {/* 출력 패널 */}
        <div className="w-80 flex flex-col bg-gray-800/30 border-l border-gray-700">
          <div className="p-3 border-b border-gray-700 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-green-400" />
            <span className="font-medium text-white">출력</span>
          </div>
          <div className="flex-1 p-4 overflow-auto">
            <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap">
              {output || '▶ 블록을 조립하고 실행 버튼을 눌러보세요!'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
