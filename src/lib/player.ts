export interface PlayerProfile {
  name: string;
  createdAt: string; // ISO date
}

export interface GameRecord {
  date: string; // YYYY-MM-DD
  score: number;
  totalCorrect: number;
  perfectScore: boolean;
  mysteryPrize: string | null;
}

export interface PlayerData {
  profile: PlayerProfile;
  games: GameRecord[];
  totalPoints: number;
}

const STORAGE_KEY = 'thr33s-player';

export function getPlayer(): PlayerData | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data) as PlayerData;
  } catch {
    return null;
  }
}

export function registerPlayer(name: string): PlayerData {
  const player: PlayerData = {
    profile: { name, createdAt: new Date().toISOString() },
    games: [],
    totalPoints: 0,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
  return player;
}

export function recordGame(score: number, totalCorrect: number, perfectScore: boolean, mysteryPrize: string | null): PlayerData | null {
  const player = getPlayer();
  if (!player) return null;

  const today = new Date().toISOString().split('T')[0];

  const record: GameRecord = {
    date: today,
    score,
    totalCorrect,
    perfectScore,
    mysteryPrize,
  };

  player.games.push(record);
  player.totalPoints += score;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
  return player;
}

export function getLeaderboard(): { daily: GameRecord[]; allTime: { totalPoints: number; gamesPlayed: number; bestScore: number; perfectGames: number } } | null {
  const player = getPlayer();
  if (!player) return null;

  const today = new Date().toISOString().split('T')[0];
  const daily = player.games.filter(g => g.date === today);

  const bestScore = player.games.reduce((max, g) => Math.max(max, g.score), 0);
  const perfectGames = player.games.filter(g => g.perfectScore).length;

  return {
    daily,
    allTime: {
      totalPoints: player.totalPoints,
      gamesPlayed: player.games.length,
      bestScore,
      perfectGames,
    },
  };
}

export function hasPlayedToday(): boolean {
  const player = getPlayer();
  if (!player) return false;
  const today = new Date().toISOString().split('T')[0];
  return player.games.some(g => g.date === today);
}

export function getStreak(): { days: number; startDate: string } {
  const player = getPlayer();
  if (!player || player.games.length === 0) return { days: 0, startDate: '' };

  const dates = [...new Set(player.games.map(g => g.date))].sort().reverse();
  let streak = 1;
  for (let i = 0; i < dates.length - 1; i++) {
    const curr = new Date(dates[i]);
    const prev = new Date(dates[i + 1]);
    const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
    if (diff === 1) streak++;
    else break;
  }

  return { days: streak, startDate: dates[dates.length - 1] };
}
