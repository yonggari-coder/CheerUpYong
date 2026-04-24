export interface Quest {
  id: string;
  title: string;
  category: 'dev' | 'exercise' | 'study' | 'daily';
  xpReward: number;
  completed: boolean;
  createdAt: string;
  completedAt?: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  description?: string;
  xpReward: number;
}

export interface RoadmapCategory {
  id: string;
  name: string;
  icon: string;
  items: RoadmapItem[];
}

export interface TrackedRepo {
  fullName: string; // "owner/repo"
  lastScannedAt?: string; // ISO date - 이후 커밋만 분석
}

// 날짜별 학습 기록 (YYYY-MM-DD → 클리어한 알고리즘 ID 목록)
export interface StudyRecord {
  date: string; // YYYY-MM-DD
  algorithmIds: string[];
}

export interface UserData {
  level: number;
  currentXp: number;
  totalXp: number;
  stage: number;
  quests: Quest[];
  completedQuests: Quest[];
  completedRoadmapIds: string[];
  roadmapCounts: Record<string, number>; // id → 풀이 횟수
  trackedRepos: TrackedRepo[];
  studyRecords: StudyRecord[];
}

export const CATEGORY_LABELS: Record<Quest['category'], string> = {
  dev: '개발',
  exercise: '운동',
  study: '학습',
  daily: '일상',
};

export const CATEGORY_COLORS: Record<Quest['category'], string> = {
  dev: 'bg-blue-500',
  exercise: 'bg-green-500',
  study: 'bg-purple-500',
  daily: 'bg-amber-500',
};

export const STAGE_NAMES: Record<number, string> = {
  1: '씨앗',
  2: '새싹',
  3: '풀잎',
  4: '꽃봉오리',
  5: '꽃',
  6: '나무',
  7: '숲',
  8: '산',
  9: '별',
  10: '마스터',
};
