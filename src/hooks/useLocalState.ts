import { useCallback, useState } from 'react';
import { ACTIVITIES, DEFAULT_ACTIVITY_STATE } from '../data/activities';
import { compressImage } from '../utils/imageCompressor';
import type { ActivityState, Person } from '../types';

const STATE_KEY = 'ishlima-activities';
const PHOTOS_KEY = 'ishlima-photos';

function loadActivities(): Record<string, ActivityState> {
  try {
    const stored = localStorage.getItem(STATE_KEY);
    const photos = JSON.parse(localStorage.getItem(PHOTOS_KEY) ?? '{}') as Record<string, string>;
    const base = stored ? (JSON.parse(stored) as Record<string, ActivityState>) : {};

    // Ensure every activity has a doc, and re-attach photo URLs from photo store
    const result: Record<string, ActivityState> = {};
    for (const a of ACTIVITIES) {
      result[a.id] = {
        ...DEFAULT_ACTIVITY_STATE,
        ...(base[a.id] ?? {}),
        // Photos live in a separate key so we can keep them large without
        // polluting the main state blob
        photoUrl: photos[a.id] ?? base[a.id]?.photoUrl ?? null,
      };
    }
    return result;
  } catch {
    return Object.fromEntries(
      ACTIVITIES.map((a) => [a.id, { ...DEFAULT_ACTIVITY_STATE, updatedAt: null }]),
    );
  }
}

function saveActivities(state: Record<string, ActivityState>) {
  // Strip photoUrl from main state blob — it lives in PHOTOS_KEY
  const stripped = Object.fromEntries(
    Object.entries(state).map(([id, s]) => [id, { ...s, photoUrl: null }]),
  );
  localStorage.setItem(STATE_KEY, JSON.stringify(stripped));
}

export function useLocalState(person: Person | null) {
  const [activities, setActivities] = useState<Record<string, ActivityState>>(loadActivities);

  const patch = useCallback((id: string, changes: Partial<ActivityState>) => {
    setActivities((prev) => {
      const next = {
        ...prev,
        [id]: { ...prev[id], ...changes, updatedAt: Date.now() },
      };
      saveActivities(next);
      return next;
    });
  }, []);

  const toggleDone = useCallback(
    (id: string) => patch(id, { done: !activities[id]?.done }),
    [activities, patch],
  );

  const setWinner = useCallback(
    (id: string, winner: Person | null) => patch(id, { winner }),
    [patch],
  );

  const incrementScore = useCallback(
    (id: string, p: Person, delta: 1 | -1) => {
      const field = p === 'ishaaq' ? 'scoreIshaaq' : 'scoreTaslima';
      const current = (activities[id]?.[field] as number) ?? 0;
      patch(id, { [field]: Math.max(0, current + delta) });
    },
    [activities, patch],
  );

  const setMostCreativeWinner = useCallback(
    (id: string, winner: Person | null) => patch(id, { mostCreativeWinner: winner }),
    [patch],
  );

  const incrementRounds = useCallback(
    (id: string, delta: 1 | -1) => {
      const current = activities[id]?.rounds ?? 0;
      patch(id, { rounds: Math.max(0, current + delta) });
    },
    [activities, patch],
  );

  const uploadPhoto = useCallback(
    async (id: string, file: File) => {
      // 640px / 0.45 quality ≈ 40–80 KB — comfortably inside localStorage limits
      const blob = await compressImage(file, 640, 0.45);
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });

      // Save photo separately so the main state blob stays small
      try {
        const photos = JSON.parse(localStorage.getItem(PHOTOS_KEY) ?? '{}') as Record<string, string>;
        photos[id] = dataUrl;
        localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
      } catch {
        // localStorage full — keep photo in memory only
      }

      setActivities((prev) => {
        const next = {
          ...prev,
          [id]: { ...prev[id], photoUrl: dataUrl, photoBy: person, updatedAt: Date.now() },
        };
        saveActivities(next);
        return next;
      });
    },
    [person],
  );

  const removePhoto = useCallback(
    (id: string) => {
      try {
        const photos = JSON.parse(localStorage.getItem(PHOTOS_KEY) ?? '{}') as Record<string, string>;
        delete photos[id];
        localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
      } catch { /* ignore */ }
      patch(id, { photoUrl: null, photoBy: null });
    },
    [patch],
  );

  return {
    activities,
    toggleDone,
    setWinner,
    incrementScore,
    setMostCreativeWinner,
    incrementRounds,
    uploadPhoto,
    removePhoto,
  };
}
