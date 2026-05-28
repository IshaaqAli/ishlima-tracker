import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
  increment,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import { db, storage, auth } from '../firebase/config';
import { ACTIVITIES } from '../data/activities';
import { compressImage } from '../utils/imageCompressor';
import type { ActivityState, Person, PresenceInfo, SyncStatus } from '../types';

const PRESENCE_WRITE_INTERVAL_MS = 20_000;
const PRESENCE_ONLINE_THRESHOLD_MS = 45_000;

const DEFAULT_DOC: Omit<ActivityState, 'updatedAt'> = {
  done: false,
  photoUrl: null,
  photoBy: null,
  scoreIshaaq: 0,
  scoreTaslima: 0,
  winner: null,
  mostCreativeWinner: null,
  rounds: 0,
};

function activityRef(roomId: string, activityId: string) {
  return doc(db, 'rooms', roomId, 'activities', activityId);
}

function presenceRef(roomId: string, person: Person) {
  return doc(db, 'rooms', roomId, 'presence', person);
}

export function useRoom(roomId: string, person: Person | null) {
  const [authed, setAuthed] = useState(false);
  const [activities, setActivities] = useState<Record<string, ActivityState>>({});
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('synced');
  const [presence, setPresence] = useState<PresenceInfo>({ ishaaq: false, taslima: false });

  // ── Anonymous auth ─────────────────────────────────────────────────────────
  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthed(true);
      } else {
        signInAnonymously(auth);
      }
    });
  }, []);

  // ── Seed + subscribe to activities ────────────────────────────────────────
  useEffect(() => {
    if (!authed) return;

    // Seed docs that don't exist yet (merge:true is idempotent)
    const seed = async () => {
      await Promise.all(
        ACTIVITIES.map((a) =>
          setDoc(
            activityRef(roomId, a.id),
            { ...DEFAULT_DOC, updatedAt: serverTimestamp() },
            { merge: true },
          ),
        ),
      );
    };
    seed();

    // Live subscription
    const unsub = onSnapshot(
      collection(db, 'rooms', roomId, 'activities'),
      (snap) => {
        const next: Record<string, ActivityState> = {};
        snap.forEach((d) => {
          next[d.id] = d.data() as ActivityState;
        });
        setActivities(next);
        setSyncStatus('synced');
      },
      () => setSyncStatus('offline'),
    );

    return unsub;
  }, [authed, roomId]);

  // ── Presence heartbeat ────────────────────────────────────────────────────
  useEffect(() => {
    if (!authed || !person) return;

    const writePresence = () =>
      setDoc(presenceRef(roomId, person), { lastSeen: serverTimestamp() });

    writePresence();
    const timer = setInterval(writePresence, PRESENCE_WRITE_INTERVAL_MS);

    const other: Person = person === 'ishaaq' ? 'taslima' : 'ishaaq';
    const unsubOther = onSnapshot(presenceRef(roomId, other), (snap) => {
      if (snap.exists()) {
        const ms = (snap.data().lastSeen?.toMillis?.() ?? 0) as number;
        setPresence((p) => ({ ...p, [other]: Date.now() - ms < PRESENCE_ONLINE_THRESHOLD_MS }));
      }
    });

    return () => {
      clearInterval(timer);
      unsubOther();
    };
  }, [authed, roomId, person]);

  // ── Write helpers (field-level only, never full overwrites) ───────────────
  const writing = useCallback(
    async <T>(fn: () => Promise<T>): Promise<T> => {
      setSyncStatus('saving');
      return fn();
    },
    [],
  );

  const toggleDone = useCallback(
    (id: string) =>
      writing(() =>
        updateDoc(activityRef(roomId, id), {
          done: !(activities[id]?.done ?? false),
          updatedAt: serverTimestamp(),
        }),
      ),
    [activities, roomId, writing],
  );

  const setWinner = useCallback(
    (id: string, winner: Person | null) =>
      writing(() =>
        updateDoc(activityRef(roomId, id), { winner, updatedAt: serverTimestamp() }),
      ),
    [roomId, writing],
  );

  const incrementScore = useCallback(
    (id: string, p: Person, delta: 1 | -1) => {
      const field = p === 'ishaaq' ? 'scoreIshaaq' : 'scoreTaslima';
      return writing(() =>
        updateDoc(activityRef(roomId, id), {
          [field]: increment(delta),
          updatedAt: serverTimestamp(),
        }),
      );
    },
    [roomId, writing],
  );

  const setMostCreativeWinner = useCallback(
    (id: string, winner: Person | null) =>
      writing(() =>
        updateDoc(activityRef(roomId, id), {
          mostCreativeWinner: winner,
          updatedAt: serverTimestamp(),
        }),
      ),
    [roomId, writing],
  );

  const incrementRounds = useCallback(
    (id: string, delta: 1 | -1) =>
      writing(() =>
        updateDoc(activityRef(roomId, id), {
          rounds: increment(delta),
          updatedAt: serverTimestamp(),
        }),
      ),
    [roomId, writing],
  );

  const uploadPhoto = useCallback(
    async (id: string, file: File, uploader: Person) => {
      setSyncStatus('saving');
      const blob = await compressImage(file);
      const storageRef = ref(storage, `proof-photos/${roomId}/${id}.jpg`);
      await uploadBytes(storageRef, blob);
      const photoUrl = await getDownloadURL(storageRef);
      await updateDoc(activityRef(roomId, id), {
        photoUrl,
        photoBy: uploader,
        updatedAt: serverTimestamp(),
      });
    },
    [roomId],
  );

  const removePhoto = useCallback(
    (id: string) =>
      writing(() =>
        updateDoc(activityRef(roomId, id), {
          photoUrl: null,
          photoBy: null,
          updatedAt: serverTimestamp(),
        }),
      ),
    [roomId, writing],
  );

  return {
    authed,
    activities,
    syncStatus,
    presence,
    toggleDone,
    setWinner,
    incrementScore,
    setMostCreativeWinner,
    incrementRounds,
    uploadPhoto,
    removePhoto,
  };
}
