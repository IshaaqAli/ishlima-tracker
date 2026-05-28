import type { Person } from '../types';

interface Props {
  onSelect: (p: Person) => void;
}

export function PersonSelector({ onSelect }: Props) {
  return (
    <div className="fixed inset-0 bg-pink-bg flex flex-col items-center justify-center p-6 z-50">
      {/* Floating hearts */}
      <span className="absolute top-10 left-6 text-3xl opacity-20 animate-float select-none">💕</span>
      <span className="absolute top-20 right-8 text-2xl opacity-15 animate-float-slow select-none">🌸</span>
      <span className="absolute bottom-20 left-10 text-2xl opacity-15 animate-float select-none" style={{ animationDelay: '2s' }}>✨</span>
      <span className="absolute bottom-32 right-6 text-3xl opacity-15 animate-float-slow select-none" style={{ animationDelay: '1s' }}>💕</span>

      <div className="text-center mb-10">
        <h1 className="font-serif text-4xl font-bold text-pink-deep leading-tight">
          ishlima<br />
          <span className="text-2xl font-normal italic text-pink-hot">× cambridge</span>
        </h1>
        <p className="mt-3 text-pink-deep/60 font-sans text-sm">day out tracker</p>
      </div>

      <div className="bg-white rounded-3xl shadow-card p-8 w-full max-w-sm text-center">
        <p className="font-serif text-xl text-pink-deep mb-2">Who are you?</p>
        <p className="text-sm text-pink-deep/50 mb-7 font-sans">You'll only need to pick once.</p>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => onSelect('ishaaq')}
            className="w-full py-4 px-6 rounded-2xl font-sans font-semibold text-white text-lg
                       bg-gradient-to-r from-ishaaq to-pink-deep
                       shadow-md active:scale-95 transition-all duration-150"
          >
            🌹 I'm Ishaaq
          </button>
          <button
            onClick={() => onSelect('taslima')}
            className="w-full py-4 px-6 rounded-2xl font-sans font-semibold text-white text-lg
                       bg-gradient-to-r from-pink-hot to-taslima
                       shadow-md active:scale-95 transition-all duration-150"
          >
            🌸 I'm Taslima
          </button>
        </div>
      </div>
    </div>
  );
}
