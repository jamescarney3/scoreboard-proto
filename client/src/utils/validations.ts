export const validateNhlApiDate = (date: string): void => {
  if (date === 'now') return;
  if (date.match(/^\d{4}-\d{2}-\d{2}$/gm)) return;
  throw new Error(`NHL API date format invalid: ${date}`);
};

const FIRST_NHL_SEASON_YEAR = 1917;
const TEAMS = 32;
const TEAMS_PER_GAME = 2;
const GAMES_PER_SEASON = 84;
const MAX_GAMES_PER_SEASON = (TEAMS / TEAMS_PER_GAME) * GAMES_PER_SEASON;

const getCurrentYear = () => new Date().getFullYear();
const getPreviousYear = () => new Date().getFullYear() - 1;
const getCurrentMonth = () => new Date().getMonth();
const afterNewYear = () => getCurrentMonth() < 8;

const validateNhlApiPlayoffGameNumber = (playoffGameNumber: string): void => {
  if (!/^\d{4}$/.test(playoffGameNumber)) {
    throw new Error('Invalid NHL API playoff game number');
  }

  const round = Number(playoffGameNumber.slice(0, 1));
  const series = Number(playoffGameNumber.slice(1, 3));
  const gameInSeries = Number(playoffGameNumber.slice(3));
  const maxSeries = 2 ** (4 - round);

  if (round < 1 || round > 4 || series < 1 || series > maxSeries || gameInSeries < 1 || gameInSeries > 7) {
    throw new Error('Invalid NHL API playoff game number');
  }
};

export const validateNhlApiGameId = (gameId: string): void => {
  if (!/^\d{10}$/.test(gameId)) {
    throw new Error('Invalid NHL API game ID format');
  }

  const calendarYear = Number(gameId.slice(0, 4));
  if (
    calendarYear < FIRST_NHL_SEASON_YEAR ||
    (afterNewYear() ? calendarYear <= getPreviousYear() : calendarYear <= getCurrentYear())
  ) {
    throw new Error('Invalid NHL API gmae ID calendar year');
  }

  const seasonCode = gameId.slice(4, 6);
  let isPostseason = false;
  if (seasonCode === '03') {
    isPostseason = true;
  } else if (seasonCode !== '01' && seasonCode !== '02') {
    throw new Error('Invalid NHL API season code');
  }

  if (isPostseason) {
    const playoffGameNumber = gameId.slice(6);
    validateNhlApiPlayoffGameNumber(playoffGameNumber);
    return;
  }

  const gameNumber = Number(gameId.slice(6));
  if (gameNumber < 1 || gameNumber > MAX_GAMES_PER_SEASON) {
    throw new Error('Invalid NHL API game number');
  }
};
