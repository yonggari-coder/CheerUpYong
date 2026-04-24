import { UserData } from '@/types';

export function getXpForLevel(level: number): number {
  return level * 100;
}

export function getStageForLevel(level: number): number {
  return Math.min(10, Math.floor((level - 1) / 10) + 1);
}

export function addXp(userData: UserData, xp: number): UserData {
  let { level, currentXp, totalXp } = userData;
  currentXp += xp;
  totalXp += xp;

  let needed = getXpForLevel(level);
  while (currentXp >= needed && level < 100) {
    currentXp -= needed;
    level++;
    needed = getXpForLevel(level);
  }

  if (level >= 100) {
    level = 100;
    currentXp = Math.min(currentXp, 0);
  }

  const stage = getStageForLevel(level);
  return { ...userData, level, currentXp, totalXp, stage };
}

export function getXpProgress(userData: UserData): number {
  if (userData.level >= 100) return 100;
  const needed = getXpForLevel(userData.level);
  return Math.round((userData.currentXp / needed) * 100);
}

export function createInitialUserData(): UserData {
  return {
    level: 1,
    currentXp: 0,
    totalXp: 0,
    stage: 1,
    quests: [],
    completedQuests: [],
    completedRoadmapIds: [],
    roadmapCounts: {},
    trackedRepos: [],
    studyRecords: [],
  };
}
