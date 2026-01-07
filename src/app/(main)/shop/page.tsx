'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  ShoppingBag,
  Sparkles,
  User,
  Palette,
  Zap,
  Crown,
  Check,
} from 'lucide-react';

const shopItems = [
  // 아바타
  {
    id: 1,
    name: '로봇 아바타',
    description: '귀여운 로봇 캐릭터',
    type: 'avatar',
    icon: '🤖',
    coinPrice: 100,
    owned: false,
  },
  {
    id: 2,
    name: '우주인 아바타',
    description: '멋진 우주 비행사',
    type: 'avatar',
    icon: '👨‍🚀',
    coinPrice: 150,
    owned: true,
  },
  {
    id: 3,
    name: '닌자 아바타',
    description: '신비로운 닌자',
    type: 'avatar',
    icon: '🥷',
    coinPrice: 200,
    owned: false,
  },
  // 테마
  {
    id: 4,
    name: '네온 테마',
    description: '화려한 네온 색상',
    type: 'theme',
    icon: '🌈',
    coinPrice: 300,
    owned: false,
  },
  {
    id: 5,
    name: '우주 테마',
    description: '신비로운 우주 배경',
    type: 'theme',
    icon: '🌌',
    gemPrice: 10,
    owned: false,
  },
  // 칭호
  {
    id: 6,
    name: '코딩 초보',
    description: '모든 초보는 이곳에서 시작!',
    type: 'title',
    icon: '🌱',
    coinPrice: 50,
    owned: true,
  },
  {
    id: 7,
    name: '코드 마법사',
    description: '코드로 마법을 부리는 자',
    type: 'title',
    icon: '🧙',
    coinPrice: 500,
    owned: false,
  },
  // 부스터
  {
    id: 8,
    name: 'XP 2배 부스터',
    description: '24시간 동안 XP 2배!',
    type: 'booster',
    icon: '⚡',
    gemPrice: 5,
    owned: false,
  },
  {
    id: 9,
    name: '힌트 무제한',
    description: '1시간 동안 힌트 무제한!',
    type: 'booster',
    icon: '💡',
    coinPrice: 200,
    owned: false,
  },
];

const typeLabels = {
  avatar: { label: '아바타', icon: User },
  theme: { label: '테마', icon: Palette },
  title: { label: '칭호', icon: Crown },
  booster: { label: '부스터', icon: Zap },
};

export default function ShopPage() {
  const { user } = useAuth();
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filteredItems = selectedType
    ? shopItems.filter((item) => item.type === selectedType)
    : shopItems;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-white mb-2">🛒 상점</h1>
        <p className="text-gray-400">코인과 젬으로 멋진 아이템을 구매하세요!</p>
      </motion.div>

      {/* 잔액 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 flex items-center gap-6"
      >
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-6 py-3 flex items-center gap-3">
          <span className="text-2xl coin-shine">🪙</span>
          <div>
            <div className="text-xs text-yellow-400">코인</div>
            <div className="text-xl font-bold text-white">{user?.coins || 0}</div>
          </div>
        </div>
        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl px-6 py-3 flex items-center gap-3">
          <span className="text-2xl coin-shine">💎</span>
          <div>
            <div className="text-xs text-cyan-400">젬</div>
            <div className="text-xl font-bold text-white">{user?.gems || 0}</div>
          </div>
        </div>
        <Button variant="outline" className="ml-auto">
          <Sparkles className="w-4 h-4 mr-2" />
          젬 충전하기
        </Button>
      </motion.div>

      {/* 카테고리 필터 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6 flex items-center gap-3"
      >
        <Button
          variant={selectedType === null ? 'default' : 'outline'}
          onClick={() => setSelectedType(null)}
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          전체
        </Button>
        {Object.entries(typeLabels).map(([type, { label, icon: Icon }]) => (
          <Button
            key={type}
            variant={selectedType === type ? 'default' : 'outline'}
            onClick={() => setSelectedType(type)}
          >
            <Icon className="w-4 h-4 mr-2" />
            {label}
          </Button>
        ))}
      </motion.div>

      {/* 아이템 목록 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        {filteredItems.map((item, index) => {
          const typeInfo = typeLabels[item.type as keyof typeof typeLabels];

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className={`bg-gray-800 rounded-xl p-4 border ${
                item.owned ? 'border-green-500/30' : 'border-gray-700'
              } card-hover`}
            >
              {/* 타입 배지 */}
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 bg-gray-700 rounded-full text-xs text-gray-400 flex items-center gap-1">
                  <typeInfo.icon className="w-3 h-3" />
                  {typeInfo.label}
                </span>
                {item.owned && (
                  <span className="px-2 py-0.5 bg-green-500/20 rounded-full text-xs text-green-400 flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    보유중
                  </span>
                )}
              </div>

              {/* 아이콘 */}
              <div className="text-5xl text-center mb-3">{item.icon}</div>

              {/* 정보 */}
              <h3 className="font-semibold text-white text-center mb-1">
                {item.name}
              </h3>
              <p className="text-sm text-gray-400 text-center mb-4">
                {item.description}
              </p>

              {/* 가격 & 구매 */}
              {item.owned ? (
                <Button variant="secondary" className="w-full" disabled>
                  보유중
                </Button>
              ) : (
                <Button className="w-full">
                  {item.coinPrice ? (
                    <>
                      <span className="mr-1">🪙</span>
                      {item.coinPrice}
                    </>
                  ) : (
                    <>
                      <span className="mr-1">💎</span>
                      {item.gemPrice}
                    </>
                  )}
                </Button>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
