import type { ActivityMeta } from '../types';

export const ACTIVITIES: ActivityMeta[] = [
  // ── Stops (tick + photo, no scoring) ──────────────────────────────────────
  {
    id: 'fitzbillies',
    title: 'Fitzbillies',
    description: 'Chelsea buns + coffee to start. Trumpington St · 10:00',
    emoji: '☕',
    scoring: 'none',
    stopNumber: 1,
  },
  {
    id: 'photo-booth',
    title: 'Photo Booth',
    description: 'Snappy Snaps, Lion Yard. Photo-booth pit stop. · 11:15',
    emoji: '📸',
    scoring: 'none',
    stopNumber: 2,
  },
  {
    id: 'little-petra',
    title: 'Little Petra',
    description: 'Lunch. Hummus + mixed grill. · 12:00',
    emoji: '🥙',
    scoring: 'none',
    stopNumber: 3,
  },
  {
    id: 'kanto-bakery',
    title: 'Kanto Bakery',
    description: 'Matcha + animal drawings. · 13:45',
    emoji: '🍵',
    scoring: 'none',
    stopNumber: 4,
  },
  {
    id: 'grill-plug',
    title: 'The Grill Plug',
    description: 'Order in for the evening. · 17:00',
    emoji: '🍖',
    scoring: 'none',
    stopNumber: 5,
  },

  // ── Trends / games ────────────────────────────────────────────────────────
  {
    id: 'rps-run',
    title: 'Rock Paper Scissors Run',
    description: 'Best of three. Loser does the food run.',
    emoji: '✊',
    scoring: 'winner',
  },
  {
    id: 'secret-photos',
    title: 'Secret Photos',
    description: 'Sneaky candid shots. Most photos wins — plus a bonus for most creative.',
    emoji: '🤫',
    scoring: 'tally',
    hasMostCreative: true,
  },
  {
    id: 'same-word-game',
    title: 'Same-Word Game',
    description: 'Say the same word simultaneously. Track rounds until you sync — then who won.',
    emoji: '💬',
    scoring: 'tally',
    hasRounds: true,
  },
  {
    id: 'animal-drawings',
    title: 'Animal Drawings',
    description: 'Draw your best animal at Kanto. Judge each other honestly.',
    emoji: '🐾',
    scoring: 'winner',
  },
  {
    id: 'secret-handshake',
    title: 'Secret Handshake',
    description: 'Invent your signature couple handshake. Film it as proof!',
    emoji: '🤝',
    scoring: 'none',
    isCollaborative: true,
  },
];

export const DEFAULT_ACTIVITY_STATE = {
  done: false,
  photoUrl: null,
  photoBy: null,
  scoreIshaaq: 0,
  scoreTaslima: 0,
  winner: null,
  mostCreativeWinner: null,
  rounds: 0,
  updatedAt: null,
} as const;
