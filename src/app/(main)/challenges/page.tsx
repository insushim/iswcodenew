'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Target,
  Flame,
  Clock,
  Trophy,
  Star,
  Zap,
  ChevronRight,
  Calendar,
  Gift,
} from 'lucide-react';

const dailyChallenges = [
  {
    id: 1,
    title: '변수 마스터',
    description: '변수를 사용해서 자기 소개 프로그램을 만들어보세요!',
    difficulty: 'easy',
    xp: 50,
    coins: 20,
    timeLimit: 15,
    completed: false,
  },
  {
    id: 2,
    title: '반복문 챌린지',
    description: '반복문으로 별 피라미드를 출력해보세요!',
    difficulty: 'medium',
    xp: 100,
    coins: 50,
    timeLimit: 20,
    completed: false,
  },
  {
    id: 3,
    title: '조건문 퀴즈',
    description: '조건문을 사용해서 점수 등급을 출력하세요!',
    difficulty: 'medium',
    xp: 100,
    coins: 50,
    timeLimit: 20,
    completed: true,
  },
];

const weeklyChallenge = {
  title: '🏆 주간 코딩 대회',
  description: '이번 주의 주제: 계산기 만들기! 가장 창의적인 계산기를 만들어보세요.',
  participants: 234,
  endDate: '2024-12-31',
  prizes: [
    { rank: 1, reward: '500 젬 + 특별 칭호' },
    { rank: 2, reward: '300 젬' },
    { rank: 3, reward: '100 젬' },
  ],
};

export default function ChallengesPage() {
  const [streak] = useState(7);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-white mb-2">🎯 챌린지</h1>
        <p className="text-gray-400">매일 새로운 도전으로 실력을 키워보세요!</p>
      </motion.div>

      {/* 연속 도전 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-xl p-6 border border-orange-500/30"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500/20 rounded-xl">
              <Flame className="w-8 h-8 text-orange-400 streak-fire" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">연속 도전 {streak}일!</h2>
              <p className="text-gray-400">
                내일도 도전하면 특별 보너스 획득!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <div
                key={day}
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  day <= streak
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-700 text-gray-500'
                }`}
              >
                {day <= streak ? '🔥' : day}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 오늘의 챌린지 */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary-400" />
                오늘의 챌린지
              </h2>
              <span className="text-sm text-gray-500">
                매일 자정에 초기화됩니다
              </span>
            </div>

            <div className="space-y-4">
              {dailyChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className={`bg-gray-800 rounded-xl p-4 border ${
                    challenge.completed
                      ? 'border-green-500/30 bg-green-500/5'
                      : 'border-gray-700'
                  } card-hover`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-xl ${
                          challenge.completed
                            ? 'bg-green-500/20'
                            : challenge.difficulty === 'easy'
                            ? 'bg-green-500/20'
                            : challenge.difficulty === 'medium'
                            ? 'bg-yellow-500/20'
                            : 'bg-red-500/20'
                        }`}
                      >
                        {challenge.completed ? (
                          <Trophy className="w-6 h-6 text-green-400" />
                        ) : (
                          <Target className="w-6 h-6 text-primary-400" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-white">
                            {challenge.title}
                          </h3>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs ${
                              challenge.difficulty === 'easy'
                                ? 'bg-green-500/20 text-green-400'
                                : challenge.difficulty === 'medium'
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-red-500/20 text-red-400'
                            }`}
                          >
                            {challenge.difficulty === 'easy'
                              ? '쉬움'
                              : challenge.difficulty === 'medium'
                              ? '보통'
                              : '어려움'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400">
                          {challenge.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {challenge.timeLimit}분
                          </span>
                          <span className="flex items-center gap-1 text-yellow-400">
                            <Star className="w-3 h-3" />
                            {challenge.xp} XP
                          </span>
                          <span className="flex items-center gap-1 text-yellow-400">
                            🪙 {challenge.coins}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Link href="/playground/text">
                      <Button
                        variant={challenge.completed ? 'secondary' : 'default'}
                        disabled={challenge.completed}
                      >
                        {challenge.completed ? '완료!' : '도전하기'}
                        {!challenge.completed && (
                          <ChevronRight className="w-4 h-4 ml-1" />
                        )}
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 사이드바 */}
        <div className="space-y-6">
          {/* 주간 대회 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-primary-600/20 to-pink-600/20 rounded-xl p-6 border border-primary-500/30"
          >
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-6 h-6 text-yellow-400" />
              <h3 className="font-semibold text-white">{weeklyChallenge.title}</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              {weeklyChallenge.description}
            </p>
            <div className="text-sm text-gray-500 mb-4">
              👥 {weeklyChallenge.participants}명 참여 중
            </div>
            <div className="space-y-2 mb-4">
              {weeklyChallenge.prizes.map((prize) => (
                <div
                  key={prize.rank}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-gray-400">
                    {prize.rank === 1
                      ? '🥇 1등'
                      : prize.rank === 2
                      ? '🥈 2등'
                      : '🥉 3등'}
                  </span>
                  <span className="text-primary-400">{prize.reward}</span>
                </div>
              ))}
            </div>
            <Button className="w-full">
              <Zap className="w-4 h-4 mr-2" />
              참가하기
            </Button>
          </motion.div>

          {/* 보상 안내 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700"
          >
            <div className="flex items-center gap-2 mb-4">
              <Gift className="w-5 h-5 text-pink-400" />
              <h3 className="font-semibold text-white">연속 도전 보상</h3>
            </div>
            <div className="space-y-3">
              {[
                { days: 3, reward: '50 코인' },
                { days: 7, reward: '100 코인 + 5 젬' },
                { days: 14, reward: '200 코인 + 10 젬' },
                { days: 30, reward: '500 코인 + 30 젬 + 특별 칭호' },
              ].map((item) => (
                <div
                  key={item.days}
                  className={`flex items-center justify-between text-sm ${
                    streak >= item.days ? 'text-green-400' : 'text-gray-500'
                  }`}
                >
                  <span>
                    {streak >= item.days ? '✅' : '⬜'} {item.days}일 연속
                  </span>
                  <span>{item.reward}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
