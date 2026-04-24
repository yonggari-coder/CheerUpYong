'use client';

import { Quest, CATEGORY_LABELS, CATEGORY_COLORS } from '@/types';

interface QuestListProps {
  quests: Quest[];
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function QuestList({ quests, onComplete, onDelete }: QuestListProps) {
  if (quests.length === 0) {
    return (
      <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-6">
        퀘스트가 없습니다. 새 퀘스트를 추가해보세요!
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {quests.map((quest) => (
        <li
          key={quest.id}
          className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
        >
          <button
            onClick={() => onComplete(quest.id)}
            className="shrink-0 w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900 transition-colors"
            title="완료"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-800 dark:text-gray-200 truncate">
              {quest.title}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`inline-block w-2 h-2 rounded-full ${CATEGORY_COLORS[quest.category]}`}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {CATEGORY_LABELS[quest.category]}
              </span>
            </div>
          </div>
          <span className="text-xs font-bold text-yellow-600 dark:text-yellow-400">
            +{quest.xpReward} XP
          </span>
          <button
            onClick={() => onDelete(quest.id)}
            className="text-gray-400 hover:text-red-500 transition-colors text-sm"
            title="삭제"
          >
            &times;
          </button>
        </li>
      ))}
    </ul>
  );
}
