'use client';

import { useState } from 'react';
import { Quest, CATEGORY_LABELS } from '@/types';

interface QuestFormProps {
  onAdd: (quest: Quest) => void;
}

const XP_DEFAULTS: Record<Quest['category'], number> = {
  dev: 50,
  exercise: 40,
  study: 45,
  daily: 20,
};

export default function QuestForm({ onAdd }: QuestFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Quest['category']>('dev');
  const [xpReward, setXpReward] = useState(50);

  function handleCategoryChange(cat: Quest['category']) {
    setCategory(cat);
    setXpReward(XP_DEFAULTS[cat]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    const quest: Quest = {
      id: crypto.randomUUID(),
      title: title.trim(),
      category,
      xpReward,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    onAdd(quest);
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="퀘스트를 입력하세요..."
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div className="flex gap-2 flex-wrap">
        {(Object.keys(CATEGORY_LABELS) as Quest['category'][]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${
              category === cat
                ? 'bg-indigo-500 text-white border-indigo-500'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-300 dark:border-gray-600 hover:border-indigo-400'
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <label className="text-xs text-gray-500 dark:text-gray-400">XP:</label>
        <input
          type="number"
          value={xpReward}
          onChange={(e) => setXpReward(Math.max(1, parseInt(e.target.value) || 1))}
          min={1}
          max={500}
          className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="ml-auto px-4 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-sm rounded-lg transition-colors"
        >
          추가
        </button>
      </div>
    </form>
  );
}
