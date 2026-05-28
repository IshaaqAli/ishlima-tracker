import { useRef, useState } from 'react';
import type { ActivityMeta, ActivityState, Person } from '../types';
import { getActivityScore } from '../utils/scoring';

interface Props {
  meta: ActivityMeta;
  state: ActivityState;
  onToggleDone: () => void;
  onSetWinner: (w: Person | null) => void;
  onIncrementScore: (p: Person, delta: 1 | -1) => void;
  onSetMostCreativeWinner: (w: Person | null) => void;
  onIncrementRounds: (delta: 1 | -1) => void;
  onUploadPhoto: (file: File) => Promise<void>;
  onRemovePhoto: () => void;
}

function WinnerButtons({
  label,
  current,
  onSelect,
}: {
  label: string;
  current: Person | null;
  onSelect: (w: Person | null) => void;
}) {
  const pick = (p: Person) => onSelect(current === p ? null : p);
  return (
    <div className="mt-3">
      <p className="text-xs font-sans text-pink-deep/50 mb-1.5 uppercase tracking-wide">{label}</p>
      <div className="flex gap-2">
        <button
          onClick={() => pick('ishaaq')}
          className={`flex-1 py-2.5 rounded-xl font-sans font-semibold text-sm transition-all active:scale-95 ${
            current === 'ishaaq'
              ? 'bg-gradient-to-r from-ishaaq to-pink-deep text-white shadow-md'
              : 'bg-pink-muted text-ishaaq border border-pink-border'
          }`}
        >
          🌹 Ishaaq
        </button>
        <button
          onClick={() => pick('taslima')}
          className={`flex-1 py-2.5 rounded-xl font-sans font-semibold text-sm transition-all active:scale-95 ${
            current === 'taslima'
              ? 'bg-gradient-to-r from-pink-hot to-taslima text-white shadow-md'
              : 'bg-pink-muted text-taslima border border-pink-border'
          }`}
        >
          🌸 Taslima
        </button>
      </div>
    </div>
  );
}

function TallyRow({
  label,
  color,
  count,
  onInc,
  onDec,
}: {
  label: string;
  color: 'ishaaq' | 'taslima';
  count: number;
  onInc: () => void;
  onDec: () => void;
}) {
  const colorMap = {
    ishaaq: { bg: 'bg-ishaaq/10', text: 'text-ishaaq', btn: 'bg-ishaaq text-white' },
    taslima: { bg: 'bg-taslima/10', text: 'text-taslima', btn: 'bg-taslima text-white' },
  } as const;
  const c = colorMap[color];

  return (
    <div className={`flex items-center gap-3 rounded-xl p-2.5 ${c.bg}`}>
      <span className={`font-sans font-semibold text-sm flex-1 ${c.text}`}>
        {color === 'ishaaq' ? '🌹' : '🌸'} {label}
      </span>
      <button
        onClick={onDec}
        className={`w-8 h-8 rounded-full ${c.btn} font-bold text-lg leading-none active:scale-90 transition-transform`}
      >
        −
      </button>
      <span className={`w-8 text-center font-bold text-lg font-sans ${c.text}`}>{count}</span>
      <button
        onClick={onInc}
        className={`w-8 h-8 rounded-full ${c.btn} font-bold text-lg leading-none active:scale-90 transition-transform`}
      >
        +
      </button>
    </div>
  );
}

function PhotoSection({
  photoUrl,
  photoBy,
  uploading,
  onClickUpload,
  onRemove,
  fileInputRef,
  onChange,
}: {
  photoUrl: string | null;
  photoBy: Person | null;
  uploading: boolean;
  onClickUpload: () => void;
  onRemove: () => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="mt-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={onChange}
      />

      {photoUrl ? (
        <div className="relative">
          <img
            src={photoUrl}
            alt="proof"
            className="w-full h-44 object-cover rounded-xl border border-pink-border"
          />
          <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
            <span className="bg-black/50 text-white text-xs rounded-full px-2 py-0.5 backdrop-blur-sm font-sans">
              {photoBy === 'ishaaq' ? '🌹 Ishaaq' : '🌸 Taslima'}
            </span>
          </div>
          <div className="absolute top-2 right-2 flex gap-1.5">
            <button
              onClick={onClickUpload}
              className="bg-black/50 text-white text-xs rounded-full px-2.5 py-1 backdrop-blur-sm font-sans active:scale-95"
            >
              Replace
            </button>
            <button
              onClick={onRemove}
              className="bg-black/50 text-white text-xs rounded-full px-2.5 py-1 backdrop-blur-sm font-sans active:scale-95"
            >
              ✕
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={onClickUpload}
          disabled={uploading}
          className="w-full py-3 rounded-xl border-2 border-dashed border-pink-border
                     text-pink-deep/60 font-sans text-sm font-medium
                     active:bg-pink-muted transition-colors flex items-center justify-center gap-2
                     disabled:opacity-60"
        >
          {uploading ? (
            <>
              <span className="w-4 h-4 border-2 border-pink-deep/40 border-t-pink-deep rounded-full animate-spin" />
              Uploading…
            </>
          ) : (
            <>📷 Add photo as proof</>
          )}
        </button>
      )}
    </div>
  );
}

export function ActivityCard({
  meta,
  state,
  onToggleDone,
  onSetWinner,
  onIncrementScore,
  onSetMostCreativeWinner,
  onIncrementRounds,
  onUploadPhoto,
  onRemovePhoto,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const score = getActivityScore(meta, state);
  const pointsLabel =
    score.ishaaq || score.taslima
      ? score.ishaaq > score.taslima
        ? '🌹 +1 Ishaaq'
        : score.taslima > score.ishaaq
          ? '🌸 +1 Taslima'
          : '⚖️ tied'
      : null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await onUploadPhoto(file);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl shadow-card mx-4 mb-3 p-4 transition-all duration-300
        ${state.done ? 'border-l-4 border-green-400' : 'border border-pink-border'}`}
    >
      {/* Header row */}
      <div className="flex items-start gap-3">
        <div className="relative flex-shrink-0">
          {meta.stopNumber && (
            <span
              className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full text-[10px] font-bold
                           bg-gradient-to-br from-pink-deep to-pink-hot text-white
                           flex items-center justify-center shadow-sm z-10"
            >
              {meta.stopNumber}
            </span>
          )}
          <span className="text-3xl leading-none">{meta.emoji}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3
                className={`font-serif font-semibold text-base leading-tight ${
                  state.done ? 'text-green-600' : 'text-pink-deep'
                }`}
              >
                {state.done && '✓ '}
                {meta.title}
              </h3>
              {meta.isCollaborative && (
                <span className="inline-block mt-0.5 text-[10px] font-sans uppercase tracking-wide
                                  bg-pink-muted text-pink-hot rounded-full px-2 py-0.5">
                  collaborative 💕
                </span>
              )}
            </div>

            {/* Done toggle */}
            <button
              onClick={onToggleDone}
              className={`flex-shrink-0 w-12 h-12 rounded-full font-bold text-xl
                           transition-all duration-200 active:scale-90 shadow-sm
                           ${
                             state.done
                               ? 'bg-gradient-to-br from-green-400 to-green-500 text-white animate-pop'
                               : 'bg-pink-muted text-pink-deep/40 border-2 border-dashed border-pink-border'
                           }`}
            >
              {state.done ? '✓' : '○'}
            </button>
          </div>

          <p className="text-xs font-sans text-pink-deep/50 mt-0.5 leading-snug">
            {meta.description}
          </p>
        </div>
      </div>

      {/* ── Scoring controls ───────────────────────────────────────────── */}

      {/* Winner selector */}
      {meta.scoring === 'winner' && (
        <WinnerButtons label="Who won?" current={state.winner} onSelect={onSetWinner} />
      )}

      {/* Tally counters (Secret Photos + regular tally) */}
      {meta.scoring === 'tally' && !meta.hasRounds && (
        <div className="mt-3 flex flex-col gap-2">
          <p className="text-xs font-sans text-pink-deep/50 uppercase tracking-wide">Score tally</p>
          <TallyRow
            label="Ishaaq"
            color="ishaaq"
            count={state.scoreIshaaq}
            onInc={() => onIncrementScore('ishaaq', 1)}
            onDec={() => onIncrementScore('ishaaq', -1)}
          />
          <TallyRow
            label="Taslima"
            color="taslima"
            count={state.scoreTaslima}
            onInc={() => onIncrementScore('taslima', 1)}
            onDec={() => onIncrementScore('taslima', -1)}
          />
        </div>
      )}

      {/* Most creative bonus (Secret Photos) */}
      {meta.hasMostCreative && (
        <WinnerButtons
          label="Most creative shot 🏅"
          current={state.mostCreativeWinner}
          onSelect={onSetMostCreativeWinner}
        />
      )}

      {/* Same-Word Game: rounds + winner */}
      {meta.hasRounds && (
        <div className="mt-3 space-y-3">
          <div>
            <p className="text-xs font-sans text-pink-deep/50 uppercase tracking-wide mb-1.5">
              Rounds played
            </p>
            <div className="flex items-center gap-4 bg-pink-muted rounded-xl p-3">
              <button
                onClick={() => onIncrementRounds(-1)}
                className="w-10 h-10 rounded-full bg-pink-deep text-white font-bold text-xl
                           active:scale-90 transition-transform flex items-center justify-center"
              >
                −
              </button>
              <span className="flex-1 text-center font-bold text-3xl font-sans text-pink-deep">
                {state.rounds}
              </span>
              <button
                onClick={() => onIncrementRounds(1)}
                className="w-10 h-10 rounded-full bg-pink-deep text-white font-bold text-xl
                           active:scale-90 transition-transform flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
          <WinnerButtons label="Who won?" current={state.winner} onSelect={onSetWinner} />
        </div>
      )}

      {/* Live points indicator */}
      {pointsLabel && (
        <div className="mt-3 text-center">
          <span className="inline-block bg-pink-bg text-pink-deep text-xs font-sans font-semibold
                           rounded-full px-3 py-1 border border-pink-border">
            {pointsLabel}
          </span>
        </div>
      )}

      {/* Photo */}
      <PhotoSection
        photoUrl={state.photoUrl}
        photoBy={state.photoBy}
        uploading={uploading}
        onClickUpload={() => fileInputRef.current?.click()}
        onRemove={onRemovePhoto}
        fileInputRef={fileInputRef}
        onChange={handleFileChange}
      />
    </div>
  );
}
