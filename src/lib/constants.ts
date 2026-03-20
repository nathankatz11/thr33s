import { RoundConfig } from './types';

export const ROUND_CONFIGS: RoundConfig[] = [
  { name: 'Round 1', questionCount: 3, timePerQuestion: 6, pointsPerCorrect: 3 },
  { name: 'Round 2', questionCount: 3, timePerQuestion: 6, pointsPerCorrect: 3 },
  { name: 'Round 3', questionCount: 3, timePerQuestion: 6, pointsPerCorrect: 3 },
];

export const FINAL_ROUND_CONFIG: RoundConfig = {
  name: 'Final Round',
  questionCount: 1,
  timePerQuestion: 3,
  pointsPerCorrect: 3,
};

// Show segment durations (in seconds) per the PDF format
export const SHOW_OPEN_DURATION = 14;
export const SHOW_CLOSE_DURATION = 8;
export const MYSTERY_BOX_TIMER = 3;
export const NAME_DRAWER_DURATION = 10;

export const PERFECT_SCORE_BONUS = 3;
export const MAX_SCORE = 33;
export const TOTAL_QUESTIONS = 10;
export const SHOW_DURATION = '3:33';

export const MYSTERY_PRIZES = [
  '🏆 $333 Gift Card!',
  '💩 A Used Sock',
  '🪣 Empty Bucket',
  '🎮 Gaming Console',
  '📎 A Single Paperclip',
  '🗑️ Literally Nothing',
  '💎 Diamond Necklace',
  '🧻 Roll of Toilet Paper',
  '🎁 Mystery Vacation',
];

export const getRandomPrizes = (): [string, string, string] => {
  const good = MYSTERY_PRIZES.filter(
    (p) => !p.includes('💩') && !p.includes('🪣') && !p.includes('📎') && !p.includes('🗑️') && !p.includes('🧻')
  );
  const bad = MYSTERY_PRIZES.filter(
    (p) => p.includes('💩') || p.includes('🪣') || p.includes('📎') || p.includes('🗑️') || p.includes('🧻')
  );

  const shuffleAndPick = (arr: string[], n: number) => {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n);
  };

  const picked = [...shuffleAndPick(bad, 2), ...shuffleAndPick(good, 1)];
  return picked.sort(() => Math.random() - 0.5) as [string, string, string];
};

export const COLORS = {
  neonPurple: '#b44aff',
  electricGold: '#ffd700',
  neonGreen: '#00ff88',
  deepBg: '#0a0015',
  darkBg: '#1a0033',
  correctGreen: '#00ff88',
  incorrectRed: '#ff3355',
  timerWarning: '#ffaa00',
  timerDanger: '#ff3355',
};
