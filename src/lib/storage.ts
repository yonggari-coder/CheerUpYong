import { UserData } from '@/types';
import { createInitialUserData } from './experience';

const STORAGE_KEY = 'cheerupyong-data';

export function loadUserData(): UserData {
  if (typeof window === 'undefined') return createInitialUserData();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialUserData();
    const data = JSON.parse(raw);
    return { ...createInitialUserData(), ...data };
  } catch {
    return createInitialUserData();
  }
}

export function saveUserData(data: UserData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
