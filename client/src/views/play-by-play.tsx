import { useParams } from 'react-router-dom';
import { PLAY_BY_PLAY_REFRESH_INTERVAL_MS, usePlayByPlayQuery } from '~/utils/queries';

const PlayByPlayView = () => {
  const { gameId } = useParams();
  const { data, error, dataUpdatedAt, isPending } = usePlayByPlayQuery(gameId!);

  return (
    <main className="play-by-play-view">
      <a href="/">Today&apos;s games</a>
      <h1>Play-by-play: Game {gameId}</h1>
      <p>Refreshing every {PLAY_BY_PLAY_REFRESH_INTERVAL_MS / 1000} seconds.</p>
      {dataUpdatedAt > 0 && <p>Last updated: {new Date(dataUpdatedAt).toLocaleTimeString()}</p>}
      {error && <p role="alert">{error.message}</p>}
      {data === undefined ? (
        isPending && <p>Loading play-by-play…</p>
      ) : (
        <pre className="play-by-play-json">{JSON.stringify(data, null, 2)}</pre>
      )}
    </main>
  );
};

export default PlayByPlayView;
