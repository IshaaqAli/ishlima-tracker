import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  initializeFirestore,
  getFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { getAuth, type Auth } from 'firebase/auth';

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY as string | undefined;
const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined;
const appId = import.meta.env.VITE_FIREBASE_APP_ID as string | undefined;

/** True when all required env vars are present. The app renders a setup screen if false. */
export const isFirebaseConfigured = Boolean(apiKey && projectId && appId);

// ── Conditional initialisation ────────────────────────────────────────────────
// We skip initializeApp entirely when the config is missing so the module
// never throws — the app renders <SetupScreen> in that case and these
// exports are never actually called.

let _app: FirebaseApp | null = null;
let _db: Firestore | null = null;
let _storage: FirebaseStorage | null = null;
let _auth: Auth | null = null;

if (isFirebaseConfigured) {
  _app = initializeApp({
    apiKey,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId,
  });

  // Try persistent multi-tab cache (needs IndexedDB).
  // Fall back to default in-memory Firestore in sandboxed environments.
  try {
    _db = initializeFirestore(_app, {
      localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
    });
  } catch {
    _db = getFirestore(_app);
  }

  _storage = getStorage(_app);
  _auth = getAuth(_app);
}

// The non-null assertions are safe: these are only consumed inside
// TrackerApp, which is only rendered when isFirebaseConfigured === true.
export const app = _app!;
export const db = _db!;
export const storage = _storage!;
export const auth = _auth!;
