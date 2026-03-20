export type GamePhase = 'lobby' | 'show_open' | 'round1' | 'round2' | 'round3' | 'pre_final' | 'final' | 'name_drawer' | 'mystery_boxes' | 'show_close' | 'results';

export interface Question {
  id: number;
  text: string;
  choices: [string, string, string];
  correctIndex: 0 | 1 | 2;
  imageUrl?: string;
  choiceImages?: [string, string, string];
}

export interface RoundConfig {
  name: string;
  questionCount: number;
  timePerQuestion: number;
  pointsPerCorrect: number;
}

export interface PlayerAnswer {
  questionId: number;
  chosenIndex: number | null;
  correct: boolean;
  timeRemaining: number;
}

export interface GameState {
  phase: GamePhase;
  currentRound: number;
  currentQuestionIndex: number;
  score: number;
  answers: PlayerAnswer[];
  perfectScore: boolean;
  selectedBox: number | null;
  mysteryPrize: string | null;
  totalCorrect: number;
  showingAnswer: boolean;
}
