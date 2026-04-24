'use client';

import { UserData } from '@/types';
import { getXpForLevel, getXpProgress } from '@/lib/experience';

interface ExpBarProps {
  userData: UserData;
}

export default function ExpBar({ userData }: ExpBarProps) {
  const progress = getXpProgress(userData);
  const needed = getXpForLevel(userData.level);

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700 dark:text-gray-300">EXP</span>
        <span className="text-gray-500 dark:text-gray-400">
          {userData.currentXp} / {needed}
        </span>
      </div>
      <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden border border-gray-300 dark:border-gray-600">
        <div
          className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1 text-right">
        총 {userData.totalXp} XP 획득
      </p>
    </div>
  );
}
