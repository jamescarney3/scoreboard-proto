import { useQuery } from '@tanstack/react-query';
import type { ScoreGame } from '~/models/score-game';
import { fetchNhlApiPlayByPlay, fetchNhlApiScore } from '~/services/nhl-api';

export const PLAY_BY_PLAY_REFRESH_INTERVAL_MS = 15_000;

type ScoreResponse = {
  games: ScoreGame[];
};

export const useScoreQuery = (date?: string) =>
  useQuery({
    queryKey: ['score', date ?? 'now'],
    queryFn: async ({ signal }) => {
      const response = await fetchNhlApiScore(date, { signal });
      return response as ScoreResponse;
    },
  });

export const usePlayByPlayQuery = (gameId: string) =>
  useQuery({
    queryKey: ['play-by-play', gameId],
    queryFn: ({ signal }) => {
      return fetchNhlApiPlayByPlay(gameId, { signal });
    },
    refetchInterval: PLAY_BY_PLAY_REFRESH_INTERVAL_MS,
  });
