'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  BookOpen,
  Code,
  Gamepad2,
  Trophy,
  ShoppingBag,
  User,
  Settings,
  LogOut,
  Rocket,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { getXPForLevel, getLevelName } from '@/lib/utils';

const menuItems = [
  { icon: Home, label: '대시보드', href: '/dashboard' },
  { icon: BookOpen, label: '학습하기', href: '/learn' },
  { icon: Code, label: '플레이그라운드', href: '/playground/block' },
  { icon: Gamepad2, label: '챌린지', href: '/challenges' },
  { icon: Trophy, label: '업적', href: '/achievements' },
  { icon: ShoppingBag, label: '상점', href: '/shop' },
  { icon: User, label: '프로필', href: '/profile' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const xpForCurrentLevel = getXPForLevel(user?.level || 1);
  const xpProgress = ((user?.xp || 0) / xpForCurrentLevel) * 100;

  return (
    <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
      {/* 로고 */}
      <div className="p-4 border-b border-gray-700">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Rocket className="w-8 h-8 text-primary-500" />
          <span className="font-bold text-white text-lg">CodeMaster</span>
        </Link>
      </div>

      {/* 사용자 정보 */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-pink-500 flex items-center justify-center text-white font-bold">
            {user?.displayName?.[0] || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white font-medium truncate">
              {user?.displayName || '사용자'}
            </div>
            <div className="text-xs text-gray-400">{getLevelName(user?.level || 1)}</div>
          </div>
        </div>

        {/* XP 바 */}
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>레벨 {user?.level || 1}</span>
            <span>
              {user?.xp || 0} / {xpForCurrentLevel} XP
            </span>
          </div>
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-pink-500 transition-all duration-500"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        </div>

        {/* 코인 & 젬 */}
        <div className="mt-3 flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <span className="coin-shine">🪙</span>
            <span className="text-yellow-400">{user?.coins || 0}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="coin-shine">💎</span>
            <span className="text-cyan-400">{user?.gems || 0}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="streak-fire">🔥</span>
            <span className="text-orange-400">{user?.streak || 0}일</span>
          </div>
        </div>
      </div>

      {/* 메뉴 */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200',
                isActive
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* 하단 */}
      <div className="p-4 border-t border-gray-700 space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span>설정</span>
        </Link>
        <button
          onClick={() => signOut()}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>로그아웃</span>
        </button>
      </div>
    </aside>
  );
}
