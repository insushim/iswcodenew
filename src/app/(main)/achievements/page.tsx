'use client';

import { motion } from 'framer-motion';
import { Trophy, Lock, Star, Sparkles } from 'lucide-react';

const achievements = [
  // 완료된 업적
  {
    id: 1,
    name: '첫 걸음',
    description: '첫 번째 레슨을 완료했어요!',
    icon: '👣',
    rarity: 'common',
    unlocked: true,
    xp: 10,
  },
  {
    id: 2,
    name: '꾸준한 학습자',
    description: '3일 연속으로 학습했어요!',
    icon: '📚',
    rarity: 'common',
    unlocked: true,
    xp: 30,
  },
  {
    id: 3,
    name: '코딩 열정',
    description: '7일 연속으로 학습했어요!',
    icon: '🔥',
    rarity: 'uncommon',
    unlocked: true,
    xp: 50,
  },
  // 미완료 업적
  {
    id: 4,
    name: '완벽주의자',
    description: '레슨에서 100점을 받아요!',
    icon: '💯',
    rarity: 'uncommon',
    unlocked: false,
    xp: 50,
  },
  {
    id: 5,
    name: '코스 마스터',
    description: '첫 번째 코스를 완료해요!',
    icon: '🎓',
    rarity: 'rare',
    unlocked: false,
    xp: 100,
  },
  {
    id: 6,
    name: '블록 마스터',
    description: '블록 코딩 10개 레슨 완료!',
    icon: '🧩',
    rarity: 'rare',
    unlocked: false,
    xp: 100,
  },
  {
    id: 7,
    name: 'Python 신동',
    description: 'Python 코스 완료!',
    icon: '🐍',
    rarity: 'epic',
    unlocked: false,
    xp: 200,
  },
  {
    id: 8,
    name: '30일 챌린지',
    description: '30일 연속 학습!',
    icon: '👑',
    rarity: 'epic',
    unlocked: false,
    xp: 300,
  },
  {
    id: 9,
    name: '코딩 레전드',
    description: '모든 코스 완료!',
    icon: '🏆',
    rarity: 'legendary',
    unlocked: false,
    xp: 1000,
  },
];

const rarityColors = {
  common: 'from-gray-500 to-gray-600',
  uncommon: 'from-green-500 to-emerald-600',
  rare: 'from-blue-500 to-indigo-600',
  epic: 'from-purple-500 to-pink-600',
  legendary: 'from-yellow-500 to-orange-600',
};

const rarityLabels = {
  common: '일반',
  uncommon: '고급',
  rare: '희귀',
  epic: '영웅',
  legendary: '전설',
};

export default function AchievementsPage() {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalXP = achievements
    .filter((a) => a.unlocked)
    .reduce((sum, a) => sum + a.xp, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-white mb-2">🏆 업적</h1>
        <p className="text-gray-400">도전을 완료하고 멋진 업적을 획득하세요!</p>
      </motion.div>

      {/* 통계 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 text-center">
          <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">
            {unlockedCount}/{achievements.length}
          </div>
          <div className="text-sm text-gray-400">획득한 업적</div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 text-center">
          <Star className="w-8 h-8 text-primary-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">{totalXP}</div>
          <div className="text-sm text-gray-400">업적 XP</div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 text-center">
          <Sparkles className="w-8 h-8 text-pink-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">
            {Math.round((unlockedCount / achievements.length) * 100)}%
          </div>
          <div className="text-sm text-gray-400">달성률</div>
        </div>
      </motion.div>

      {/* 업적 목록 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 * index }}
            className={`relative bg-gray-800 rounded-xl p-4 border ${
              achievement.unlocked
                ? 'border-primary-500/30'
                : 'border-gray-700 opacity-60'
            } card-hover`}
          >
            {/* 희귀도 배지 */}
            <div className="absolute top-3 right-3">
              <span
                className={`px-2 py-0.5 rounded-full text-xs bg-gradient-to-r ${
                  rarityColors[achievement.rarity as keyof typeof rarityColors]
                } text-white`}
              >
                {rarityLabels[achievement.rarity as keyof typeof rarityLabels]}
              </span>
            </div>

            {/* 아이콘 */}
            <div
              className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 ${
                achievement.unlocked
                  ? `bg-gradient-to-br ${rarityColors[achievement.rarity as keyof typeof rarityColors]} shadow-lg`
                  : 'bg-gray-700'
              }`}
            >
              {achievement.unlocked ? (
                achievement.icon
              ) : (
                <Lock className="w-6 h-6 text-gray-500" />
              )}
            </div>

            {/* 내용 */}
            <h3
              className={`font-semibold mb-1 ${
                achievement.unlocked ? 'text-white' : 'text-gray-500'
              }`}
            >
              {achievement.name}
            </h3>
            <p className="text-sm text-gray-400 mb-3">
              {achievement.description}
            </p>

            {/* 보상 */}
            <div className="flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1 text-yellow-400">
                <Star className="w-3 h-3" />
                {achievement.xp} XP
              </span>
              {achievement.unlocked && (
                <span className="text-green-400 ml-auto">✓ 획득</span>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
