import { useState } from 'react';
import type { ActivityMeta, ActivityState } from '../types';

interface PhotoEntry {
  meta: ActivityMeta;
  state: ActivityState;
}

interface Props {
  photos: PhotoEntry[];
  compact?: boolean;
}

export function PhotoWall({ photos, compact = false }: Props) {
  const [enlarged, setEnlarged] = useState<PhotoEntry | null>(null);

  if (photos.length === 0) return null;

  return (
    <>
      <div className={`grid grid-cols-2 gap-2 ${compact ? '' : 'px-0'}`}>
        {photos.map(({ meta, state }) => (
          <button
            key={meta.id}
            className="relative rounded-xl overflow-hidden border border-pink-border active:scale-95 transition-transform"
            onClick={() => setEnlarged({ meta, state })}
          >
            <img
              src={state.photoUrl!}
              alt={meta.title}
              className="w-full h-32 object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
              <p className="text-white text-xs font-sans font-medium leading-tight truncate">
                {meta.emoji} {meta.title}
              </p>
              <p className="text-white/70 text-[10px] font-sans">
                {state.photoBy === 'ishaaq' ? '🌹 Ishaaq' : '🌸 Taslima'}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {enlarged && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center p-4"
          onClick={() => setEnlarged(null)}
        >
          <div className="w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <img
              src={enlarged.state.photoUrl!}
              alt={enlarged.meta.title}
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="mt-3 text-center">
              <p className="text-white font-serif text-lg">
                {enlarged.meta.emoji} {enlarged.meta.title}
              </p>
              <p className="text-white/60 text-sm font-sans mt-0.5">
                by {enlarged.state.photoBy === 'ishaaq' ? '🌹 Ishaaq' : '🌸 Taslima'}
              </p>
            </div>
            <button
              onClick={() => setEnlarged(null)}
              className="mt-4 w-full py-3 rounded-2xl bg-white/10 text-white font-sans text-sm
                         border border-white/20 active:bg-white/20"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
