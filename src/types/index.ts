export type Person = 'ishaaq' | 'taslima';

export type ScoringType = 'none' | 'winner' | 'tally';

export interface ActivityMeta {
  id: string;
  title: string;
  description: string;
  emoji: string;
  scoring: ScoringType;
  stopNumber?: number;
  /** Same-Word Game: shows shared rounds counter + winner toggle */
  hasRounds?: boolean;
  /** Secret Photos: shows extra "most creative" winner toggle (+1 bonus) */
  hasMostCreative?: boolean;
  /** Secret Handshake: no scoring, just a tick + proof */
  isCollaborative?: boolean;
}

export interface ActivityState {
  done: boolean;
  photoUrl: string | null;
  photoBy: Person | null;
  /** Per-person tally counter (atomic increments only) */
  scoreIshaaq: number;
  scoreTaslima: number;
  /** Winner-type selection or Same-Word Game override */
  winner: Person | null;
  /** Secret Photos bonus */
  mostCreativeWinner: Person | null;
  /** Same-Word Game: total rounds played */
  rounds: number;
  updatedAt: unknown;
}

export type SyncStatus = 'synced' | 'saving' | 'offline';

export interface PresenceInfo {
  ishaaq: boolean;
  taslima: boolean;
}
