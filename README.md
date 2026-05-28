# ishlima × cambridge 💕

A live-synced day-out tracker for Ishaaq + Taslima. Built with React + Vite + TypeScript, styled with Tailwind CSS, and backed by Firebase.

## Setup (≈ 5 minutes)

### 1 — Create a free Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and click **Add project**.
2. Give it a name (e.g. `ishlima-tracker`). No need to enable Google Analytics.
3. The project uses the **Spark (free) plan** — no card required and projects don't pause from inactivity.

### 2 — Enable the three Firebase services

Inside your new project:

| Service | Where to find it | Action |
|---------|-----------------|--------|
| **Firestore** | Build → Firestore Database | Create database → Start in **test mode** (you'll add rules below) → choose any region |
| **Storage** | Build → Storage | Get started → accept defaults |
| **Anonymous Auth** | Build → Authentication → Sign-in method | Enable **Anonymous** |

### 3 — Paste the security rules

**Firestore rules** (Firestore → Rules tab):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /rooms/{roomId}/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**Storage rules** (Storage → Rules tab):
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /proof-photos/{roomId}/{file} {
      allow read, write: if request.auth != null;
    }
  }
}
```

> The room ID in the URL acts as a shared secret — only people who know it see the data.

### 4 — Copy your Firebase config into `.env`

1. In the Firebase console: ⚙️ Project Settings → Your apps → **Add app** → Web (</>) → register the app.
2. Copy the `firebaseConfig` values.
3. In this repo, copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abc123
```

### 5 — Install and run

```bash
npm install
npm run dev
```

### 6 — Share the link

Pick a shared room code — something memorable and hard to guess:

```
http://localhost:5173/?room=ishlima-cambridge-june25
```

Share **the same URL** with each other. Each person picks their name on first load. Everything stays in sync in real time via Firestore.

For production, deploy to Vercel/Netlify and share the production URL instead.

---

## 7 — Google Maps (optional upgrade)

The app uses **OpenStreetMap + Leaflet** out of the box — no API key needed.

To switch to Google Maps:
1. Go to [Google Cloud Console](https://console.cloud.google.com) → APIs & Services → Credentials → **Create API key**.
2. Enable **Maps JavaScript API** for that key.
3. Add to `.env`:
   ```
   VITE_GOOGLE_MAPS_API_KEY=AIzaSy...
   ```
4. In [`src/components/MapSection.tsx`](src/components/MapSection.tsx), replace the `<MapContainer>` / Leaflet block with `@googlemaps/js-api-loader` logic using the commented guidance in that file.

---

## Architecture notes

- **Real-time sync** — Firestore `onSnapshot` listeners keep both phones identical within ~1 second.
- **Offline support** — `persistentLocalCache` (Firebase v10) shows last-known state instantly offline; reconciles automatically when back online.
- **Atomic counters** — tally buttons use Firestore `increment()` so simultaneous taps from both phones both count.
- **Field-level writes** — only the changed field is written (e.g. `{ done: true }`), never full overwrites, preventing the two phones from clobbering each other.
- **Presence** — a Firestore heartbeat doc is written every 20 s; the other person shows as "here too" if their heartbeat is < 45 s old.
- **Photo compression** — images are resized to max 1280 px (JPEG 0.72) before upload to keep Storage usage low.

## Tech stack

| Layer | Choice |
|-------|--------|
| UI framework | React 18 + Vite + TypeScript |
| Styling | Tailwind CSS |
| Map | Leaflet + react-leaflet (OSM) |
| Database | Firebase Firestore |
| Photos | Firebase Storage |
| Auth | Firebase Anonymous Auth |
| Confetti | canvas-confetti |
