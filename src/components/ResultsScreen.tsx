import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { ActivityMeta, ActivityState } from '../types';
import { PhotoWall } from './PhotoWall';

interface Props {
  activities: Array<{ meta: ActivityMeta; state: ActivityState }>;
  scores: { ishaaq: number; taslima: number };
  onClose: () => void;
}

export function ResultsScreen({ activities, scores, onClose }: Props) {
  const { ishaaq, taslima } = scores;
  const winner: 'ishaaq' | 'taslima' | 'tie' =
    ishaaq > taslima ? 'ishaaq' : taslima > ishaaq ? 'taslima' : 'tie';

  const doneCount = activities.filter((a) => a.state.done).length;
  const photos = activities.filter((a) => a.state.photoUrl);

  // ── Confetti burst ─────────────────────────────────────────────────────────
  useEffect(() => {
    const colors = ['#D4145A', '#FF4D88', '#FFB6C1', '#FFFFFF', '#FF85A8'];
    const end = Date.now() + 3500;

    (function burst() {
      confetti({ particleCount: 4, angle: 55, spread: 60, origin: { x: 0 }, colors });
      confetti({ particleCount: 4, angle: 125, spread: 60, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(burst);
    })();
  }, []);

  const winnerLabel =
    winner === 'tie'
      ? "It's a perfect tie! 💕"
      : winner === 'ishaaq'
        ? '🌹 Ishaaq wins!'
        : '🌸 Taslima wins!';

  return (
    <div className="fixed inset-0 bg-pink-bg z-50 overflow-y-auto">
      <div className="min-h-screen flex flex-col items-center pb-12 pt-8 px-4">

        {/* Trophy + announcement */}
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 animate-pop">
            {winner === 'tie' ? '🤝' : '🏆'}
          </div>
          <h1 className="font-serif text-3xl font-bold text-pink-deep leading-tight">
            {winnerLabel}
          </h1>
          <p className="font-serif italic text-pink-hot text-lg mt-1">ishlima × cambridge</p>
        </div>

        {/* Score cards */}
        <div className="flex gap-3 w-full max-w-sm mb-6">
          <div
            className={`flex-1 rounded-2xl p-5 text-center transition-all shadow-card
              ${winner === 'ishaaq'
                ? 'bg-gradient-to-br from-ishaaq to-pink-deep text-white scale-105'
                : 'bg-white border border-pink-border'
              }`}
          >
            <div className="text-3xl mb-1">🌹</div>
            <div className={`font-serif font-bold text-4xl ${winner === 'ishaaq' ? 'text-white' : 'text-ishaaq'}`}>
              {ishaaq}
            </div>
            <div className={`font-sans text-sm mt-1 ${winner === 'ishaaq' ? 'text-white/80' : 'text-pink-deep/50'}`}>
              Ishaaq
            </div>
            {winner === 'ishaaq' && <div className="text-yellow-300 text-lg mt-1">★ winner ★</div>}
          </div>

          <div
            className={`flex-1 rounded-2xl p-5 text-center transition-all shadow-card
              ${winner === 'taslima'
                ? 'bg-gradient-to-br from-pink-hot to-taslima text-white scale-105'
                : 'bg-white border border-pink-border'
              }`}
          >
            <div className="text-3xl mb-1">🌸</div>
            <div className={`font-serif font-bold text-4xl ${winner === 'taslima' ? 'text-white' : 'text-taslima'}`}>
              {taslima}
            </div>
            <div className={`font-sans text-sm mt-1 ${winner === 'taslima' ? 'text-white/80' : 'text-pink-deep/50'}`}>
              Taslima
            </div>
            {winner === 'taslima' && <div className="text-yellow-300 text-lg mt-1">★ winner ★</div>}
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-3 w-full max-w-sm mb-6">
          <div className="flex-1 bg-white rounded-2xl p-4 text-center shadow-card border border-pink-border">
            <div className="font-serif text-3xl font-bold text-pink-deep">{doneCount}</div>
            <div className="font-sans text-xs text-pink-deep/50 mt-0.5">of {activities.length} done</div>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 text-center shadow-card border border-pink-border">
            <div className="font-serif text-3xl font-bold text-pink-deep">{photos.length}</div>
            <div className="font-sans text-xs text-pink-deep/50 mt-0.5">photos taken</div>
          </div>
        </div>

        {/* Photo recap */}
        {photos.length > 0 && (
          <div className="w-full max-w-sm mb-6">
            <h2 className="font-serif text-lg text-pink-deep mb-3">Memories from today ✨</h2>
            <PhotoWall photos={photos} compact />
          </div>
        )}

        {/* Activity breakdown */}
        <div className="w-full max-w-sm mb-8 bg-white rounded-2xl shadow-card border border-pink-border overflow-hidden">
          <div className="px-4 py-3 border-b border-pink-border">
            <h2 className="font-serif text-base text-pink-deep">Activity recap</h2>
          </div>
          {activities.map(({ meta, state }) => (
            <div key={meta.id} className="flex items-center gap-3 px-4 py-2.5 border-b border-pink-border/50 last:border-0">
              <span className="text-xl">{meta.emoji}</span>
              <span className={`flex-1 font-sans text-sm ${state.done ? 'text-pink-deep' : 'text-pink-deep/40 line-through'}`}>
                {meta.title}
              </span>
              <span className="text-green-500 text-base">{state.done ? '✓' : '—'}</span>
            </div>
          ))}
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="w-full max-w-sm py-4 rounded-2xl font-sans font-semibold text-pink-deep
                     border-2 border-pink-border bg-white shadow-card active:scale-95 transition-all"
        >
          Back to tracker
        </button>
      </div>
    </div>
  );
}
