import type { Person } from '../types';

interface Props {
  scores: { ishaaq: number; taslima: number };
  person: Person;
}

export function Header({ scores, person }: Props) {
  const ishaaqLeads = scores.ishaaq > scores.taslima;
  const taslimaLeads = scores.taslima > scores.ishaaq;

  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-pink-deep via-pink-hot to-[#FF85A8] text-white pt-safe-top">
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/8 pointer-events-none" />

      <div className="relative px-5 pt-8 pb-6 text-center">
        <h1 className="font-serif text-4xl font-bold tracking-tight leading-none">ishlima</h1>
        <p className="font-serif text-base italic text-white/80 mt-0.5">× cambridge</p>
        <p className="font-sans text-xs text-white/60 mt-1 uppercase tracking-widest">day out tracker</p>

        {/* Scoreboard */}
        <div className="mt-5 inline-flex items-center gap-1 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
          <span className={`font-sans font-semibold text-sm px-2 py-0.5 rounded-full transition-all ${
            ishaaqLeads ? 'bg-white text-ishaaq shadow-sm' : 'text-white/80'
          }`}>
            🌹 Ishaaq {scores.ishaaq}
          </span>
          <span className="text-white/40 text-xs mx-0.5">·</span>
          <span className={`font-sans font-semibold text-sm px-2 py-0.5 rounded-full transition-all ${
            taslimaLeads ? 'bg-white text-taslima shadow-sm' : 'text-white/80'
          }`}>
            🌸 Taslima {scores.taslima}
          </span>
          {scores.ishaaq === scores.taslima && scores.ishaaq > 0 && (
            <span className="text-white/50 text-xs ml-1">tied</span>
          )}
        </div>

        {/* Who you are */}
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1
                           text-xs font-sans text-white/80 border border-white/15">
            Playing as {person === 'ishaaq' ? '🌹 Ishaaq' : '🌸 Taslima'}
            <button
              className="text-white/40 hover:text-white/70 ml-0.5 transition-colors text-[10px]"
              onClick={() => {
                localStorage.removeItem('ishlima-person');
                window.location.reload();
              }}
            >
              change
            </button>
          </span>
        </div>
      </div>
    </header>
  );
}
