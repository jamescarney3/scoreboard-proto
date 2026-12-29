import { useParams } from 'react-router-dom';
import { StoreGame } from '~/models/score-game';
import { useScoreQuery } from '~/utils/queries';

const getLocalDate = (): string => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getNavigationDate = (date?: string): string => {
  if (!date) return getLocalDate();

  const parsedDate = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    return getLocalDate();
  }
  return date;
};

const shiftDate = (date: string, days: number): string => {
  const shiftedDate = new Date(`${date}T00:00:00.000Z`);
  shiftedDate.setUTCDate(shiftedDate.getUTCDate() + days);
  return shiftedDate.toISOString().slice(0, 10);
};

const DailyGamesView = () => {
  const { date } = useParams();
  const { data, error, isPending } = useScoreQuery(date);
  const games = data?.games;

  const navigationDate = getNavigationDate(date);
  const previousDate = shiftDate(navigationDate, -1);
  const nextDate = shiftDate(navigationDate, 1);

  return (
    <main className="daily-games-view">
      <h1>{date ? `NHL Games for ${date}` : "Today's NHL Games"}</h1>
      <nav className="daily-games-nav" aria-label="Game dates">
        <a href={`/daily-games/${shiftDate(navigationDate, -1)}`}>{previousDate}</a>
        <a href="/daily-games">Today</a>
        <a href={`/daily-games/${shiftDate(navigationDate, 1)}`}>{nextDate}</a>
      </nav>
      {error && <p role="alert">{error.message}</p>}
      {isPending && <p>Loading scores…</p>}
      {games?.length === 0 && <p>{date ? 'No games scheduled for this date.' : 'No games scheduled today.'}</p>}
      {games && games.length > 0 && (
        <ul className="daily-games-list">
          {games.map((data) => {
            const game = new StoreGame(data);
            const showScores =
              game.isPreGame || (game.awayTeamScore !== undefined && game.homeTeamScore !== undefined);
            const awayScore = game.isPreGame ? 0 : game.awayTeamScore;
            const homeScore = game.isPreGame ? 0 : game.homeTeamScore;

            return (
              <li key={game.id}>
                <a
                  href={`/play-by-play/${game.id}`}
                  aria-label={`View play-by-play for ${game.awayTeamName} at ${game.homeTeamName}`}
                >
                  <div className="daily-game-matchup">
                    <span className="daily-game-teams">
                      <span className="daily-game-team">
                        <img src={game.awayTeamLogo} alt="" />
                        {game.awayTeamName}
                      </span>
                      @
                      <span className="daily-game-team">
                        {game.homeTeamName}
                        <img src={game.homeTeamLogo} alt="" />
                      </span>
                    </span>
                    <span className="daily-game-result">
                      {game.isLive && <span className="daily-game-indicator live">LIVE</span>}
                      {game.isPreGame && <span className="daily-game-indicator pre">PRE</span>}
                      {showScores ? (
                        <span className="daily-game-scores">
                          <span className="daily-game-score">
                            <span>{game.awayTeamAbbrev}</span>
                            <span>{awayScore}</span>
                          </span>
                          <span aria-hidden="true">-</span>
                          <span className="daily-game-score">
                            <span>{homeScore}</span>
                            <span>{game.homeTeamAbbrev}</span>
                          </span>
                        </span>
                      ) : (
                        <span className="daily-game-status">{game.status}</span>
                      )}
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
};

export default DailyGamesView;
