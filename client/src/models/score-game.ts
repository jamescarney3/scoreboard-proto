export type ScoreTeam = {
  abbrev: string;
  logo: string;
  name: {
    default: string;
  };
  score?: number;
};

export type ScoreGame = {
  id: number;
  awayTeam: ScoreTeam;
  homeTeam: ScoreTeam;
  gameState: string;
  startTimeUTC?: string;
};

export class StoreGame {
  private readonly _data: ScoreGame;

  constructor(data: ScoreGame) {
    this._data = data;
  }

  get id(): number {
    return this._data.id;
  }

  get awayTeamName(): string {
    return this._data.awayTeam.name?.default;
  }

  get awayTeamAbbrev(): string {
    return this._data.awayTeam.abbrev;
  }

  get awayTeamScore(): number | undefined {
    return this._data.awayTeam.score;
  }

  get awayTeamLogo(): string {
    return this._data.awayTeam.logo;
  }

  get homeTeamName(): string {
    return this._data.homeTeam.name?.default;
  }

  get homeTeamAbbrev(): string {
    return this._data.homeTeam.abbrev;
  }

  get homeTeamScore(): number | undefined {
    return this._data.homeTeam.score;
  }

  get homeTeamLogo(): string {
    return this._data.homeTeam.logo;
  }

  get isLive(): boolean {
    return this._data.gameState === 'LIVE' || this._data.gameState === 'CRIT';
  }

  get isPreGame(): boolean {
    return this._data.gameState === 'PRE';
  }

  get status(): string {
    const { gameState, startTimeUTC } = this._data;

    if (gameState === 'FUT' && startTimeUTC)
      return new Date(startTimeUTC).toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      });

    return gameState;
  }
}
