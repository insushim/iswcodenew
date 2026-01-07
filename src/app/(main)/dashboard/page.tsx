'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getCourses, getUserProgress } from '@/lib/firebase-services';
import { getXPForLevel, getLevelName, getGradeLabel } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Flame,
  BookOpen,
  Trophy,
  Clock,
  ChevronRight,
  Zap,
  Target,
  Star,
  Code,
  Sparkles,
} from 'lucide-react';
import type { Course, Progress as ProgressType } from '@/types';

export default function DashboardPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [progress, setProgress] = useState<ProgressType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      const [coursesData, progressData] = await Promise.all([
        getCourses({ gradeMin: user?.grade, gradeMax: user?.grade }),
        getUserProgress(user!.uid),
      ]);
      setCourses(coursesData);
      setProgress(progressData);
    } catch (error) {
      console.error('Dashboard load error:', error);
    } finally {
      setLoading(false);
    }
  };

  const completedLessons = progress.filter(
    (p) => p.status === 'completed' || p.status === 'mastered'
  ).length;
  const totalTimeMinutes = Math.floor(
    progress.reduce((sum, p) => sum + (p.timeSpent || 0), 0) / 60
  );
  const xpForLevel = getXPForLevel(user?.level || 1);
  const xpProgress = ((user?.xp || 0) / xpForLevel) * 100;

  const stats = [
    {
      icon: Flame,
      label: '연속 학습',
      value: `${user?.streak || 0}일`,
      color: 'bg-orange-500/20',
      iconColor: 'text-orange-400',
    },
    {
      icon: BookOpen,
      label: '완료한 레슨',
      value: `${completedLessons}개`,
      color: 'bg-green-500/20',
      iconColor: 'text-green-400',
    },
    {
      icon: Trophy,
      label: '총 XP',
      value: user?.xp || 0,
      color: 'bg-yellow-500/20',
      iconColor: 'text-yellow-400',
    },
    {
      icon: Clock,
      label: '학습 시간',
      value: `${totalTimeMinutes}분`,
      color: 'bg-blue-500/20',
      iconColor: 'text-blue-400',
    },
  ];

  const quickActions = [
    {
      icon: Code,
      label: '블록 코딩',
      href: '/playground/block',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Zap,
      label: '텍스트 코딩',
      href: '/playground/text',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Sparkles,
      label: 'AI 바이브 코딩',
      href: '/playground/vibe',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Target,
      label: '일일 챌린지',
      href: '/challenges',
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* 환영 메시지 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-white">
          안녕하세요, {user?.displayName}님! 👋
        </h1>
        <p className="text-gray-400 mt-1">
          {getGradeLabel(user?.grade || 5)} · {getLevelName(user?.level || 1)}
        </p>
      </motion.div>

      {/* 통계 카드 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-4 gap-4 mb-8"
      >
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl p-4 border border-gray-700 card-hover"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 ${stat.color} rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
              <div>
                <div className="text-sm text-gray-400">{stat.label}</div>
                <div className="text-xl font-bold text-white">{stat.value}</div>
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* XP 프로그레스 & 빠른 액션 */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* XP 프로그레스 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">레벨 진행률</h3>
              <p className="text-sm text-gray-400">{getLevelName(user?.level || 1)}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold gradient-text">Lv.{user?.level || 1}</div>
              <div className="text-xs text-gray-500">
                {user?.xp || 0} / {xpForLevel} XP
              </div>
            </div>
          </div>
          <Progress value={xpProgress} className="h-4" />
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-gray-500">다음 레벨까지</span>
            <span className="text-primary-400 font-medium">
              {xpForLevel - (user?.xp || 0)} XP 필요
            </span>
          </div>
        </motion.div>

        {/* 빠른 액션 */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold text-white mb-4">빠른 시작</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <Link key={index} href={action.href}>
                <div
                  className={`p-4 rounded-xl bg-gradient-to-br ${action.color} bg-opacity-10 border border-white/10 hover:border-white/30 transition-all cursor-pointer`}
                >
                  <action.icon className="w-6 h-6 text-white mb-2" />
                  <div className="text-sm font-medium text-white">{action.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 추천 코스 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">📚 추천 코스</h2>
          <Link href="/learn">
            <Button variant="ghost" size="sm">
              전체보기
              <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-800 rounded-xl h-48 animate-pulse"
                />
              ))
            : courses.slice(0, 3).map((course, index) => (
                <Link key={course.id} href={`/learn/${course.id}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="bg-gray-800 rounded-xl p-4 border border-gray-700 card-hover cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">
                        {course.type === 'block'
                          ? '🧩'
                          : course.type === 'text'
                          ? '💻'
                          : course.type === 'vibe'
                          ? '✨'
                          : '📚'}
                      </span>
                      <div className="flex-1">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs ${
                            course.difficulty === 'beginner'
                              ? 'bg-green-500/20 text-green-400'
                              : course.difficulty === 'elementary'
                              ? 'bg-blue-500/20 text-blue-400'
                              : course.difficulty === 'intermediate'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          Level {course.level}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-white mb-1">{course.title}</h3>
                    <p className="text-sm text-gray-400 line-clamp-2 mb-3">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{course.lessonCount}개 레슨</span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400" />
                        {course.totalXP} XP
                      </span>
                    </div>
                  </motion.div>
                </Link>
              ))}
        </div>
      </motion.div>

      {/* 오늘의 목표 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-primary-600/20 to-pink-600/20 rounded-xl p-6 border border-primary-500/30"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">🎯 오늘의 목표</h3>
            <p className="text-gray-400">레슨 3개 완료하고 100 XP 획득하기!</p>
          </div>
          <Link href="/learn">
            <Button>
              학습 시작
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
