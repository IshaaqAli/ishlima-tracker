import { useState } from 'react';
import { Header } from './components/Header';
import { PersonSelector } from './components/PersonSelector';
import { MapSection } from './components/MapSection';
import { ActivityCard } from './components/ActivityCard';
import { PhotoWall } from './components/PhotoWall';
import { ResultsScreen } from './components/ResultsScreen';
import { useLocalState } from './hooks/useLocalState';
import { ACTIVITIES, DEFAULT_ACTIVITY_STATE } from './data/activities';
import { calculateTotalScores } from './utils/scoring';
import type { ActivityState, Person } from './types';

function getStoredPerson(): Person | null {
  const v = localStorage.getItem('ishlima-person');
  return v === 'ishaaq' || v === 'taslima' ? v : null;
}

function safeState(s: ActivityState | undefined): ActivityState {
  return s ?? { ...DEFAULT_ACTIVITY_STATE, updatedAt: null };
}

const HEARTS = [
  { ch: '💕', cls: 'top-[8%]  left-[4%]  text-3xl opacity-[0.12] animate-float',      delay: '0s' },
  { ch: '🌸', cls: 'top-[14%] right-[5%] text-2xl opacity-[0.10] animate-float-slow', delay: '1s' },
  { ch: '✨', cls: 'top-[45%] left-[3%]  text-xl  opacity-[0.10] animate-float',      delay: '2.5s' },
  { ch: '💕', cls: 'top-[60%] right-[4%] text-2xl opacity-[0.08] animate-float-slow', delay: '0.5s' },
  { ch: '🌸', cls: 'top-[78%] left-[6%]  text-2xl opacity-[0.10] animate-float',      delay: '3s' },
  { ch: '✨', cls: 'top-[88%] right-[6%] text-xl  opacity-[0.08] animate-float-slow', delay: '1.5s' },
];

export function App() {
  const [person, setPerson] = useState<Person | null>(getStoredPerson);
  const [showResults, setShowResults] = useState(false);

  const {
    activities,
    toggleDone,
    setWinner,
    incrementScore,
    setMostCreativeWinner,
    incrementRounds,
    uploadPhoto,
    removePhoto,
  } = useLocalState(person);

  if (!person) {
    return (
      <PersonSelector
        onSelect={(p) => {
          localStorage.setItem('ishlima-person', p);
          setPerson(p);
        }}
      />
    );
  }

  const scores = calculateTotalScores(ACTIVITIES, activities);

  const allPhotos = ACTIVITIES
    .filter((m) => activities[m.id]?.photoUrl)
    .map((m) => ({ meta: m, state: safeState(activities[m.id]) }));

  const allActivitiesForResults = ACTIVITIES.map((m) => ({
    meta: m,
    state: safeState(activities[m.id]),
  }));

  return (
    <div className="min-h-screen bg-pink-bg font-sans relative">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden>
        {HEARTS.map((h, i) => (
          <span key={i} className={`absolute select-none ${h.cls}`} style={{ animationDelay: h.delay }}>
            {h.ch}
          </span>
        ))}
      </div>

      <div className="relative z-10">
        <Header scores={scores} person={person} />

        <main className="pb-10">
          <MapSection />

          <section className="mt-4">
            <div className="px-5 mb-3">
              <h2 className="font-serif text-xl text-pink-deep">Today's Adventure</h2>
              <p className="text-xs text-pink-deep/40 font-sans mt-0.5">Tap ○ to tick off each stop.</p>
            </div>

            {ACTIVITIES.map((meta) => (
              <ActivityCard
                key={meta.id}
                meta={meta}
                state={safeState(activities[meta.id])}
                onToggleDone={() => toggleDone(meta.id)}
                onSetWinner={(w) => setWinner(meta.id, w)}
                onIncrementScore={(p, d) => incrementScore(meta.id, p, d)}
                onSetMostCreativeWinner={(w) => setMostCreativeWinner(meta.id, w)}
                onIncrementRounds={(d) => incrementRounds(meta.id, d)}
                onUploadPhoto={(f) => uploadPhoto(meta.id, f)}
                onRemovePhoto={() => removePhoto(meta.id)}
              />
            ))}
          </section>

          {allPhotos.length > 0 && (
            <section className="mt-6 px-4">
              <h2 className="font-serif text-xl text-pink-deep mb-3">Our Moments ✨</h2>
              <PhotoWall photos={allPhotos} />
            </section>
          )}

          <div className="mt-8 px-4">
            <button
              onClick={() => setShowResults(true)}
              className="w-full py-4 rounded-2xl font-sans font-bold text-lg text-white
                         bg-gradient-to-r from-pink-deep via-pink-hot to-[#FF85A8]
                         shadow-lg active:scale-95 transition-all duration-150"
            >
              🎉 Finish the Day
            </button>
          </div>
        </main>
      </div>

      {showResults && (
        <ResultsScreen
          activities={allActivitiesForResults}
          scores={scores}
          onClose={() => setShowResults(false)}
        />
      )}
    </div>
  );
}
