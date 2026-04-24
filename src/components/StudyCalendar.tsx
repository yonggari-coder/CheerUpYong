'use client';

import { useState } from 'react';
import { StudyRecord } from '@/types';
import { ALGORITHM_ROADMAP } from '@/data/algorithm-roadmap';

interface StudyCalendarProps {
  studyRecords: StudyRecord[];
}

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];

function getAlgoName(id: string): string {
  for (const cat of ALGORITHM_ROADMAP) {
    const item = cat.items.find((i) => i.id === id);
    if (item) return item.title;
  }
  return id;
}

function getAlgoCatIcon(id: string): string {
  for (const cat of ALGORITHM_ROADMAP) {
    if (cat.items.some((i) => i.id === id)) return cat.icon;
  }
  return '';
}

export default function StudyCalendar({ studyRecords }: StudyCalendarProps) {
  const [viewDate, setViewDate] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const recordMap = new Map<string, string[]>();
  for (const r of studyRecords) {
    recordMap.set(r.date, r.algorithmIds);
  }

  function toDateStr(d: number): string {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }

  function prevMonth() {
    setViewDate(new Date(year, month - 1, 1));
    setSelectedDate(null);
  }

  function nextMonth() {
    setViewDate(new Date(year, month + 1, 1));
    setSelectedDate(null);
  }

  const selectedAlgos = selectedDate ? recordMap.get(selectedDate) || [] : [];

  return (
    <div className="space-y-3">
      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <button onClick={prevMonth} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 px-2 py-1">&lt;</button>
        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
          {year}년 {month + 1}월
        </span>
        <button onClick={nextMonth} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 px-2 py-1">&gt;</button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-[10px] text-gray-400 font-medium py-1">{d}</div>
        ))}

        {/* Empty cells */}
        {Array.from({ length: firstDay }, (_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Day cells */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const dateStr = toDateStr(day);
          const algos = recordMap.get(dateStr);
          const count = algos?.length || 0;
          const isSelected = selectedDate === dateStr;
          const isToday = dateStr === new Date().toISOString().slice(0, 10);

          return (
            <button
              key={day}
              onClick={() => setSelectedDate(isSelected ? null : dateStr)}
              className={`relative aspect-square flex flex-col items-center justify-center rounded-lg text-xs transition-colors ${
                isSelected
                  ? 'bg-indigo-500 text-white'
                  : count > 0
                  ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/60'
                  : isToday
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 ring-1 ring-indigo-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <span>{day}</span>
              {count > 0 && (
                <span className={`text-[8px] font-bold ${isSelected ? 'text-indigo-200' : 'text-green-500 dark:text-green-400'}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Date Detail */}
      {selectedDate && (
        <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{selectedDate}</p>
          {selectedAlgos.length === 0 ? (
            <p className="text-xs text-gray-400">학습 기록 없음</p>
          ) : (
            <ul className="space-y-1">
              {selectedAlgos.map((id) => (
                <li key={id} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300">
                  <span>{getAlgoCatIcon(id)}</span>
                  <span>{getAlgoName(id)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
