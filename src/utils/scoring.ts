import type { ActivityMeta, ActivityState } from '../types';

export function getActivityScore(
  meta: ActivityMeta,
  state: ActivityState | undefined,
): { ishaaq: number; taslima: number } {
  if (!state) return { ishaaq: 0, taslima: 0 };

  if (meta.scoring === 'winner') {
    return {
      ishaaq: state.winner === 'ishaaq' ? 1 : 0,
      taslima: state.winner === 'taslima' ? 1 : 0,
    };
  }

  if (meta.scoring === 'tally') {
    let ishaaq = 0;
    let taslima = 0;

    if (meta.hasRounds) {
      // Same-Word Game: manual winner toggle carries the point
      if (state.winner === 'ishaaq') ishaaq = 1;
      else if (state.winner === 'taslima') taslima = 1;
    } else {
      // Regular tally: higher count wins the point
      if (state.scoreIshaaq > state.scoreTaslima) ishaaq = 1;
      else if (state.scoreTaslima > state.scoreIshaaq) taslima = 1;
    }

    // Most-creative bonus point (Secret Photos)
    if (meta.hasMostCreative) {
      if (state.mostCreativeWinner === 'ishaaq') ishaaq += 1;
      else if (state.mostCreativeWinner === 'taslima') taslima += 1;
    }

    return { ishaaq, taslima };
  }

  return { ishaaq: 0, taslima: 0 };
}

export function calculateTotalScores(
  activities: ActivityMeta[],
  states: Record<string, ActivityState>,
): { ishaaq: number; taslima: number } {
  return activities.reduce(
    (acc, meta) => {
      const s = getActivityScore(meta, states[meta.id]);
      return { ishaaq: acc.ishaaq + s.ishaaq, taslima: acc.taslima + s.taslima };
    },
    { ishaaq: 0, taslima: 0 },
  );
}
