'use client';

import { STAGE_NAMES } from '@/types';

interface LevelBadgeProps {
  level: number;
  stage: number;
}

export default function LevelBadge({ level, stage }: LevelBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900 border border-indigo-300 dark:border-indigo-700">
      <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
        {STAGE_NAMES[stage]}
      </span>
      <span className="text-xs text-indigo-500 dark:text-indigo-400">
        Lv.{level}
      </span>
    </div>
  );
}
