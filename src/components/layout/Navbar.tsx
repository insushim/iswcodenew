'use client';

import { Bell, Search } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/ui/input';

export function Navbar() {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-gray-800/50 border-b border-gray-700 px-6 flex items-center justify-between">
      {/* 검색 */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <Input placeholder="레슨, 코스 검색..." className="pl-10 bg-gray-700/50" />
      </div>

      {/* 오른쪽 메뉴 */}
      <div className="flex items-center gap-4">
        {/* 알림 */}
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* 스트릭 */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-500/10 rounded-full border border-orange-500/30">
          <span className="streak-fire">🔥</span>
          <span className="text-sm text-orange-400 font-medium">
            {user?.streak || 0}일 연속
          </span>
        </div>
      </div>
    </header>
  );
}
