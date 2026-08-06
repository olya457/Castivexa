import React, {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {lakeCatalogue} from '../data/lakes';
import {
  loadState,
  PersistedState,
  saveState,
} from '../storage/persistence';
import {Lake, LearningStats, QuizResult, StudyNote} from '../types';

type LibraryValue = {
  hydrated: boolean;
  onboarded: boolean;
  completeOnboarding(): void;

  lakes: Lake[];
  toggleBookmark(id: string): void;
  markViewed(id: string): void;

  notes: StudyNote[];
  addNote(note: StudyNote): void;
  removeNote(id: string): void;

  results: QuizResult[];
  recordResult(result: QuizResult): void;

  stats: LearningStats;
  resetProgress(): void;
};

const LibraryContext = createContext<LibraryValue | null>(null);

export function LibraryProvider({children}: PropsWithChildren) {
  const [hydrated, setHydrated] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [lakes, setLakes] = useState<Lake[]>(lakeCatalogue);
  const [notes, setNotes] = useState<StudyNote[]>([]);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [viewedIds, setViewedIds] = useState<string[]>([]);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    let active = true;
    loadState()
      .then(saved => {
        if (!active || !saved) {
          return;
        }
        if (saved.onboarded !== undefined) {
          setOnboarded(saved.onboarded);
        }
        if (saved.lakes) {
        
          const savedById = new Map(saved.lakes.map(l => [l.id, l]));
          setLakes(
            lakeCatalogue.map(base => {
              const stored = savedById.get(base.id);
              return stored ? {...base, bookmarked: stored.bookmarked} : base;
            }),
          );
        }
        if (saved.notes) {
          setNotes(saved.notes);
        }
        if (saved.results) {
          setResults(saved.results);
        }
        if (saved.viewedIds) {
          setViewedIds(saved.viewedIds);
        }
      })
      .catch(error => console.warn('Unable to restore state', error))
      .finally(() => {
        if (active) {
          setHydrated(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      const snapshot: PersistedState = {
        onboarded,
        lakes,
        notes,
        results,
        viewedIds,
      };
      saveState(snapshot).catch(error =>
        console.warn('Unable to save state', error),
      );
    }, 180);
    return () => clearTimeout(saveTimer.current);
  }, [hydrated, onboarded, lakes, notes, results, viewedIds]);

  const markViewed = useCallback((id: string) => {
    setViewedIds(current =>
      current.includes(id) ? current : [...current, id],
    );
  }, []);

  const stats = useMemo<LearningStats>(() => {
    const bookmarks = lakes.filter(l => l.bookmarked).length;
    const bestScorePct = results.reduce(
      (best, r) => Math.max(best, Math.round((r.correct / r.total) * 100)),
      0,
    );
    return {
      lakesViewed: viewedIds.length,
      bookmarks,
      quizzesTaken: results.length,
      bestScorePct,
      notes: notes.length,
    };
  }, [lakes, results, viewedIds, notes]);

  const value = useMemo<LibraryValue>(
    () => ({
      hydrated,
      onboarded,
      completeOnboarding: () => setOnboarded(true),
      lakes,
      toggleBookmark: id =>
        setLakes(current =>
          current.map(l =>
            l.id === id ? {...l, bookmarked: !l.bookmarked} : l,
          ),
        ),
      markViewed,
      notes,
      addNote: note => setNotes(current => [note, ...current]),
      removeNote: id => setNotes(current => current.filter(n => n.id !== id)),
      results,
      recordResult: result => setResults(current => [result, ...current]),
      stats,
      resetProgress: () => {
        setNotes([]);
        setResults([]);
        setViewedIds([]);
        setLakes(lakeCatalogue.map(l => ({...l, bookmarked: false})));
      },
    }),
    [hydrated, onboarded, lakes, notes, results, stats, markViewed],
  );

  return (
    <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
  );
}

export function useLibrary(): LibraryValue {
  const value = useContext(LibraryContext);
  if (!value) {
    throw new Error('useLibrary must be used inside LibraryProvider');
  }
  return value;
}
