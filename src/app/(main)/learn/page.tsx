'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { getCourses, getUserProgress } from '@/lib/firebase-services';
import { getGradeLabel } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  BookOpen,
  Star,
  Clock,
  ChevronRight,
  Puzzle,
  Code,
  Globe,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { Course, Progress as ProgressType } from '@/types';

const LEVELS = [
  { level: 1, name: '코딩 씨앗', emoji: '🌱', grades: '초1-2', color: 'from-green-500 to-emerald-500' },
  { level: 2, name: '코딩 새싹', emoji: '🌿', grades: '초3-4', color: 'from-teal-500 to-cyan-500' },
  { level: 3, name: '코딩 나무', emoji: '🌳', grades: '초5-6', color: 'from-blue-500 to-indigo-500' },
  { level: 4, name: '코딩 숲', emoji: '🌲', grades: '중1-3', color: 'from-purple-500 to-violet-500' },
  { level: 5, name: '코딩 산', emoji: '🏔️', grades: '고1-3', color: 'from-pink-500 to-rose-500' },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'block':
      return Puzzle;
    case 'text':
      return Code;
    case 'web':
      return Globe;
    case 'vibe':
      return Sparkles;
    default:
      return BookOpen;
  }
};

export default function LearnPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [progress, setProgress] = useState<ProgressType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      const [coursesData, progressData] = await Promise.all([
        getCourses(),
        getUserProgress(user!.uid),
      ]);
      setCourses(coursesData);
      setProgress(progressData);

      // 사용자 학년에 맞는 레벨 선택
      const userGrade = user?.grade || 5;
      if (userGrade <= 2) setSelectedLevel(1);
      else if (userGrade <= 4) setSelectedLevel(2);
      else if (userGrade <= 6) setSelectedLevel(3);
      else if (userGrade <= 9) setSelectedLevel(4);
      else setSelectedLevel(5);
    } catch (error) {
      console.error('Load error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCourseProgress = (courseId: string) => {
    const courseProgress = progress.filter((p) => p.courseId === courseId);
    if (courseProgress.length === 0) return 0;
    const completed = courseProgress.filter(
      (p) => p.status === 'completed' || p.status === 'mastered'
    ).length;
    return Math.round((completed / courseProgress.length) * 100);
  };

  const filteredCourses = selectedLevel
    ? courses.filter((c) => c.level === selectedLevel)
    : courses;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-white mb-2">📚 학습하기</h1>
        <p className="text-gray-400">
          {getGradeLabel(user?.grade || 5)}을 위한 맞춤형 커리큘럼
        </p>
      </motion.div>

      {/* 레벨 선택 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          <Button
            variant={selectedLevel === null ? 'default' : 'outline'}
            onClick={() => setSelectedLevel(null)}
          >
            전체
          </Button>
          {LEVELS.map((level) => (
            <Button
              key={level.level}
              variant={selectedLevel === level.level ? 'default' : 'outline'}
              onClick={() => setSelectedLevel(level.level)}
              className="whitespace-nowrap"
            >
              <span className="mr-2">{level.emoji}</span>
              {level.name}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* 코스 목록 */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-gray-800 rounded-xl h-64 animate-pulse"
            />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="text-center py-20">
          <Trophy className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-bold text-white mb-2">
            코스가 준비 중이에요!
          </h3>
          <p className="text-gray-400">
            곧 새로운 코스가 추가될 예정입니다.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCourses.map((course, index) => {
            const TypeIcon = getTypeIcon(course.type);
            const progressPercent = getCourseProgress(course.id);
            const levelInfo = LEVELS.find((l) => l.level === course.level);

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link href={`/learn/${course.id}`}>
                  <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden card-hover cursor-pointer">
                    {/* 썸네일 */}
                    <div
                      className={`h-32 bg-gradient-to-br ${levelInfo?.color || 'from-primary-500 to-pink-500'} relative`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <TypeIcon className="w-16 h-16 text-white/30" />
                      </div>
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-1 bg-black/30 rounded-full text-xs text-white">
                          {levelInfo?.emoji} Level {course.level}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            course.type === 'block'
                              ? 'bg-purple-500/50 text-purple-100'
                              : course.type === 'text'
                              ? 'bg-blue-500/50 text-blue-100'
                              : course.type === 'web'
                              ? 'bg-green-500/50 text-green-100'
                              : 'bg-yellow-500/50 text-yellow-100'
                          }`}
                        >
                          {course.type === 'block'
                            ? '블록코딩'
                            : course.type === 'text'
                            ? '텍스트코딩'
                            : course.type === 'web'
                            ? '웹개발'
                            : 'AI코딩'}
                        </span>
                      </div>
                    </div>

                    {/* 내용 */}
                    <div className="p-4">
                      <h3 className="font-semibold text-white mb-1 line-clamp-1">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                        {course.description}
                      </p>

                      {/* 진행률 */}
                      {progressPercent > 0 && (
                        <div className="mb-4">
                          <div className="flex justify-between text-xs text-gray-500 mb-1">
                            <span>진행률</span>
                            <span>{progressPercent}%</span>
                          </div>
                          <Progress value={progressPercent} className="h-2" />
                        </div>
                      )}

                      {/* 메타 정보 */}
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            {course.lessonCount}개 레슨
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {course.estimatedHours}시간
                          </span>
                        </div>
                        <span className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-3 h-3" />
                          {course.totalXP} XP
                        </span>
                      </div>
                    </div>

                    {/* 시작 버튼 */}
                    <div className="px-4 pb-4">
                      <Button className="w-full" size="sm">
                        {progressPercent > 0 ? '이어서 학습' : '시작하기'}
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
