'use client';

import { useState } from 'react';
import { RoadmapCategory } from '@/types';

interface RoadmapProps {
  roadmap: RoadmapCategory[];
  completedIds: string[];
  counts: Record<string, number>;
  onComplete: (id: string, xp: number) => void;
}

export default function Roadmap({ roadmap, completedIds, counts, onComplete }: RoadmapProps) {
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenCategoryId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="space-y-2">
      {roadmap.map((cat) => {
        const doneCount = cat.items.filter((item) => completedIds.includes(item.id)).length;
        const total = cat.items.length;
        const allDone = doneCount === total;
        const isOpen = openCategoryId === cat.id;
        const progress = Math.round((doneCount / total) * 100);
        const catTotalSolves = cat.items.reduce((sum, item) => sum + (counts[item.id] || 0), 0);

        return (
          <div key={cat.id} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
            <button
              onClick={() => toggle(cat.id)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="text-lg">{cat.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold ${allDone ? 'text-green-600 dark:text-green-400' : 'text-gray-800 dark:text-gray-200'}`}>
                    {cat.name}
                  </span>
                  <span className="text-xs text-gray-400">{doneCount}/{total}</span>
                  {catTotalSolves > 0 && (
                    <span className="text-[10px] text-indigo-400">({catTotalSolves}회 풀이)</span>
                  )}
                </div>
                <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-1.5">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${allDone ? 'bg-green-500' : 'bg-indigo-500'}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <span className={`text-xs transition-transform ${isOpen ? 'rotate-90' : ''}`}>&#9654;</span>
            </button>

            {isOpen && (
              <div className="px-4 pb-3 space-y-1.5">
                {cat.items.map((item) => {
                  const done = completedIds.includes(item.id);
                  const count = counts[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                        done ? 'bg-green-50 dark:bg-green-950/30' : 'bg-gray-50 dark:bg-gray-800'
                      }`}
                    >
                      <button
                        onClick={() => onComplete(item.id, item.xpReward)}
                        className="shrink-0 w-6 h-6 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-xs flex items-center justify-center transition-colors cursor-pointer"
                        title="+1 풀이"
                      >
                        +
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${done ? 'text-gray-700 dark:text-gray-300' : 'text-gray-800 dark:text-gray-200'}`}>
                          {item.title}
                        </p>
                        {item.description && (
                          <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{item.description}</p>
                        )}
                      </div>
                      {count > 0 && (
                        <span className="text-xs font-bold text-indigo-500 shrink-0">
                          {count}회
                        </span>
                      )}
                      <span className="text-xs font-bold shrink-0 text-yellow-600 dark:text-yellow-400">
                        +{item.xpReward} XP
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
