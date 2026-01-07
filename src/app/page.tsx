'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Rocket,
  Code2,
  Brain,
  Gamepad2,
  Trophy,
  Users,
  Sparkles,
  ChevronRight,
} from 'lucide-react';

const features = [
  {
    icon: Code2,
    title: '블록 → 텍스트 → AI 코딩',
    description: '단계별로 자연스럽게 코딩을 배워요',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Brain,
    title: 'AI 맞춤 힌트',
    description: 'Gemini AI가 친절하게 도와줘요',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Gamepad2,
    title: '게임처럼 재미있게',
    description: 'XP, 레벨업, 업적으로 즐겁게 배워요',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Trophy,
    title: '404개 레슨',
    description: '초1부터 고3까지 체계적인 커리큘럼',
    color: 'from-yellow-500 to-orange-500',
  },
];

const stats = [
  { value: '404', label: '레슨' },
  { value: '12', label: '학년' },
  { value: '5', label: '레벨' },
  { value: '∞', label: '가능성' },
];

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="w-12 h-12 spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 overflow-hidden">
      {/* 헤더 */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Rocket className="w-8 h-8 text-primary-500" />
              <span className="text-xl font-bold gradient-text">CodeMaster Pro</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost">로그인</Button>
              </Link>
              <Link href="/register">
                <Button>시작하기</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* 히어로 섹션 */}
      <section className="relative pt-32 pb-20 px-4">
        {/* 배경 그라디언트 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 rounded-full border border-primary-500/30 mb-6">
              <Sparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-300">
                Gemini AI 기반 맞춤형 코딩 교육
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">코딩 마스터</span>가 되는
              <br />
              가장 쉬운 방법
            </h1>

            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              초등학교 1학년부터 고등학교 3학년까지,
              <br />
              AI와 함께하는 재미있는 코딩 여행을 시작하세요!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="xl" className="btn-pulse">
                  무료로 시작하기
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="xl">
                  이미 계정이 있어요
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* 통계 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 grid grid-cols-4 gap-8 max-w-2xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 기능 소개 섹션 */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">왜 CodeMaster Pro인가요?</h2>
            <p className="text-gray-400">게임처럼 재미있고, 학교처럼 체계적인 코딩 교육</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 card-hover"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 학년별 코스 미리보기 */}
      <section className="py-20 px-4 bg-gray-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">학년별 맞춤 커리큘럼</h2>
            <p className="text-gray-400">
              2022 개정 교육과정 정보교과 성취기준 완벽 반영
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {[
              { level: 1, grades: '초1-2', name: '코딩 씨앗', emoji: '🌱', type: '블록코딩' },
              { level: 2, grades: '초3-4', name: '코딩 새싹', emoji: '🌿', type: '블록+텍스트' },
              { level: 3, grades: '초5-6', name: '코딩 나무', emoji: '🌳', type: 'Python+웹' },
              { level: 4, grades: '중1-3', name: '코딩 숲', emoji: '🌲', type: 'JS+알고리즘' },
              { level: 5, grades: '고1-3', name: '코딩 산', emoji: '🏔️', type: 'React+AI/ML' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800 border border-gray-700 rounded-xl p-4 text-center card-hover"
              >
                <div className="text-4xl mb-2">{item.emoji}</div>
                <div className="text-xs text-gray-500 mb-1">LEVEL {item.level}</div>
                <div className="font-semibold mb-1">{item.name}</div>
                <div className="text-sm text-primary-400">{item.grades}</div>
                <div className="text-xs text-gray-500 mt-2">{item.type}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary-600/20 to-pink-600/20 border border-primary-500/30 rounded-3xl p-12"
          >
            <Users className="w-16 h-16 text-primary-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              지금 바로 코딩 모험을 시작하세요!
            </h2>
            <p className="text-gray-400 mb-8">
              완전 무료로 시작할 수 있어요. 언제든지 업그레이드 가능!
            </p>
            <Link href="/register">
              <Button size="xl" className="btn-pulse">
                <Rocket className="mr-2 w-5 h-5" />
                무료로 시작하기
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-primary-500" />
            <span className="text-sm text-gray-400">
              © 2024 CodeMaster Pro. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">
              이용약관
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              개인정보처리방침
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              문의하기
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
