import AsyncStorage from '@react-native-async-storage/async-storage';
import {Lake, QuizResult, StudyNote} from '../types';

export const STORAGE_KEY = '@castivexa/state_v1';

export type PersistedState = {
  onboarded: boolean;
  lakes: Lake[];
  notes: StudyNote[];
  results: QuizResult[];
  viewedIds: string[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function decodeState(raw: string): Partial<PersistedState> {
  const parsed: unknown = JSON.parse(raw);
  if (!isRecord(parsed)) {
    throw new Error('Saved state must be an object');
  }
  const out: Partial<PersistedState> = {};
  if (typeof parsed.onboarded === 'boolean') {
    out.onboarded = parsed.onboarded;
  }
  if (Array.isArray(parsed.lakes)) {
    out.lakes = parsed.lakes as Lake[];
  }
  if (Array.isArray(parsed.notes)) {
    out.notes = parsed.notes as StudyNote[];
  }
  if (Array.isArray(parsed.results)) {
    out.results = parsed.results as QuizResult[];
  }
  if (Array.isArray(parsed.viewedIds)) {
    out.viewedIds = parsed.viewedIds.filter(
      (id): id is string => typeof id === 'string',
    );
  }
  return out;
}

export async function loadState(): Promise<Partial<PersistedState> | null> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  return decodeState(raw);
}

export async function saveState(state: PersistedState): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
