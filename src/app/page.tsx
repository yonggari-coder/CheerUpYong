'use client';

import { useState, useEffect, useCallback } from 'react';
import { Quest, UserData, STAGE_NAMES } from '@/types';
import { addXp } from '@/lib/experience';
import { loadUserData, saveUserData } from '@/lib/storage';
import Character from '@/components/Character';
import ExpBar from '@/components/ExpBar';
import LevelBadge from '@/components/LevelBadge';
import QuestForm from '@/components/QuestForm';
import QuestList from '@/components/QuestList';
import Roadmap from '@/components/Roadmap';
import GitHubScan from '@/components/GitHubScan';
import StudyCalendar from '@/components/StudyCalendar';
import { BACKEND_ROADMAP } from '@/data/roadmap';
import { ALGORITHM_ROADMAP } from '@/data/algorithm-roadmap';

const ALL_ROADMAPS = [...BACKEND_ROADMAP, ...ALGORITHM_ROADMAP];

export default function Home() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [animating, setAnimating] = useState(false);
  const [xpToast, setXpToast] = useState<number | null>(null);

  useEffect(() => {
    setUserData(loadUserData());
  }, []);

  const persist = useCallback((data: UserData) => {
    setUserData(data);
    saveUserData(data);
  }, []);

  function showXpEffect(xp: number) {
    setXpToast(xp);
    setAnimating(true);
    setTimeout(() => { setAnimating(false); setXpToast(null); }, 1000);
  }

  function addStudyRecord(data: UserData, id: string, date: string): UserData {
    const existing = data.studyRecords.find((r) => r.date === date);
    const updatedRecords = existing
      ? data.studyRecords.map((r) =>
          r.date === date ? { ...r, algorithmIds: [...r.algorithmIds, id] } : r
        )
      : [...data.studyRecords, { date, algorithmIds: [id] }];
    return { ...data, studyRecords: updatedRecords };
  }

  function handleAddQuest(quest: Quest) {
    if (!userData) return;
    persist({ ...userData, quests: [...userData.quests, quest] });
  }

  function handleCompleteQuest(id: string) {
    if (!userData) return;
    const quest = userData.quests.find((q) => q.id === id);
    if (!quest) return;

    const completed: Quest = { ...quest, completed: true, completedAt: new Date().toISOString() };
    const remaining = userData.quests.filter((q) => q.id !== id);
    const updated = addXp(
      { ...userData, quests: remaining, completedQuests: [...userData.completedQuests, completed] },
      quest.xpReward
    );
    persist(updated);
    showXpEffect(quest.xpReward);
  }

  function handleCompleteRoadmap(id: string, xp: number) {
    if (!userData) return;
    const today = new Date().toISOString().slice(0, 10);
    const newCount = (userData.roadmapCounts[id] || 0) + 1;

    let data: UserData = {
      ...userData,
      completedRoadmapIds: userData.completedRoadmapIds.includes(id)
        ? userData.completedRoadmapIds
        : [...userData.completedRoadmapIds, id],
      roadmapCounts: { ...userData.roadmapCounts, [id]: newCount },
    };
    data = addStudyRecord(data, id, today);
    data = addXp(data, xp);
    persist(data);
    showXpEffect(xp);
  }

  function handleRepoAdd(fullName: string) {
    if (!userData) return;
    persist({ ...userData, trackedRepos: [...userData.trackedRepos, { fullName }] });
  }

  function handleRepoRemove(fullName: string) {
    if (!userData) return;
    persist({ ...userData, trackedRepos: userData.trackedRepos.filter((r) => r.fullName !== fullName) });
  }

  function handleScanComplete(ids: string[], dateMap: Record<string, string[]>, repoFullName: string) {
    if (!userData) return;
    const newIds = ids.filter((id) => !userData.completedRoadmapIds.includes(id));

    const totalXp = ids.reduce((sum, id) => {
      const item = ALL_ROADMAPS.flatMap((c) => c.items).find((i) => i.id === id);
      return sum + (item?.xpReward || 0);
    }, 0);

    const updatedRepos = userData.trackedRepos.map((r) =>
      r.fullName === repoFullName ? { ...r, lastScannedAt: new Date().toISOString() } : r
    );

    // Update counts for all matched ids
    const updatedCounts = { ...userData.roadmapCounts };
    for (const id of ids) {
      updatedCounts[id] = (updatedCounts[id] || 0) + 1;
    }

    // Merge dateMap into studyRecords
    let updatedRecords = [...userData.studyRecords];
    for (const [date, algoIds] of Object.entries(dateMap)) {
      const existing = updatedRecords.find((r) => r.date === date);
      if (existing) {
        updatedRecords = updatedRecords.map((r) =>
          r.date === date ? { ...r, algorithmIds: [...r.algorithmIds, ...algoIds] } : r
        );
      } else {
        updatedRecords.push({ date, algorithmIds: algoIds });
      }
    }

    const base = {
      ...userData,
      completedRoadmapIds: [...new Set([...userData.completedRoadmapIds, ...newIds])],
      roadmapCounts: updatedCounts,
      trackedRepos: updatedRepos,
      studyRecords: updatedRecords,
    };

    if (totalXp > 0) {
      const updated = addXp(base, totalXp);
      persist(updated);
      showXpEffect(totalXp);
    } else {
      persist(base);
    }
  }

  function handleDeleteQuest(id: string) {
    if (!userData) return;
    persist({ ...userData, quests: userData.quests.filter((q) => q.id !== id) });
  }

  if (!userData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-400">로딩 중...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex gap-6 px-6 py-8 max-w-6xl mx-auto w-full">
      {/* Left Column - Character & Calendar */}
      <div className="w-80 shrink-0 sticky top-8 self-start flex flex-col gap-6">
        {/* Character Section */}
        <div className="relative flex flex-col items-center gap-4 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          {xpToast !== null && (
            <span className="xp-toast absolute top-2 right-4 text-yellow-500 font-bold text-sm">
              +{xpToast} XP
            </span>
          )}
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-100">나 키우기</h1>
          <Character stage={userData.stage} level={userData.level} animate={animating} />
          <LevelBadge level={userData.level} stage={userData.stage} />
          <ExpBar userData={userData} />

          {/* Stage Progression */}
          <div className="w-full pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {Array.from({ length: 10 }, (_, i) => {
                const stage = i + 1;
                const isCurrent = userData.stage === stage;
                const isPast = userData.stage > stage;
                return (
                  <div
                    key={stage}
                    className={`flex flex-col items-center shrink-0 w-6 py-1 rounded text-center ${
                      isCurrent
                        ? 'bg-indigo-100 dark:bg-indigo-950'
                        : ''
                    }`}
                    title={`${STAGE_NAMES[stage]} (Lv.${(stage - 1) * 10 + 1}-${stage * 10})`}
                  >
                    <span className={`text-xs ${isPast ? 'opacity-60' : isCurrent ? '' : 'opacity-25'}`}>
                      {['🌱','🌿','🍀','🌷','🌸','🌳','🏔️','⛰️','⭐','👑'][i]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Study Calendar */}
        <div className="p-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">학습 달력</h2>
          <StudyCalendar studyRecords={userData.studyRecords} />
        </div>
      </div>

      {/* Right Column - Roadmaps, Quests, Scan */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        {/* GitHub Scan */}
        <div className="p-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">GitHub 스캔</h2>
          <GitHubScan
            trackedRepos={userData.trackedRepos}
            completedIds={userData.completedRoadmapIds}
            onRepoAdd={handleRepoAdd}
            onRepoRemove={handleRepoRemove}
            onScanComplete={handleScanComplete}
          />
        </div>

        {/* Algorithm Roadmap */}
        <div className="p-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300">알고리즘 로드맵</h2>
            <span className="text-xs text-gray-400">
              {userData.completedRoadmapIds.filter((id) => id.startsWith('algo-')).length}/{ALGORITHM_ROADMAP.reduce((sum, c) => sum + c.items.length, 0)}
            </span>
          </div>
          <Roadmap
            roadmap={ALGORITHM_ROADMAP}
            completedIds={userData.completedRoadmapIds}
            counts={userData.roadmapCounts}
            onComplete={handleCompleteRoadmap}
          />
        </div>

        {/* Backend Roadmap */}
        <div className="p-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300">백엔드 로드맵</h2>
            <span className="text-xs text-gray-400">
              {userData.completedRoadmapIds.filter((id) => !id.startsWith('algo-')).length}/{BACKEND_ROADMAP.reduce((sum, c) => sum + c.items.length, 0)}
            </span>
          </div>
          <Roadmap
            roadmap={BACKEND_ROADMAP}
            completedIds={userData.completedRoadmapIds}
            counts={userData.roadmapCounts}
            onComplete={handleCompleteRoadmap}
          />
        </div>

        {/* Quest Form */}
        <div className="p-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">커스텀 퀘스트</h2>
          <QuestForm onAdd={handleAddQuest} />
        </div>

        {/* Quest List */}
        {userData.quests.length > 0 && (
          <div className="p-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300">진행 중인 퀘스트</h2>
              <span className="text-xs text-gray-400">{userData.quests.length}개</span>
            </div>
            <QuestList
              quests={userData.quests}
              onComplete={handleCompleteQuest}
              onDelete={handleDeleteQuest}
            />
          </div>
        )}
      </div>
    </div>
  );
}
