import { GameState, GamePhase, PlayerAnswer } from './types';
import { ROUND_CONFIGS, FINAL_ROUND_CONFIG, PERFECT_SCORE_BONUS, TOTAL_QUESTIONS } from './constants';

export function createInitialState(): GameState {
  return {
    phase: 'lobby',
    currentRound: 0,
    currentQuestionIndex: 0,
    score: 0,
    answers: [],
    perfectScore: false,
    selectedBox: null,
    mysteryPrize: null,
    totalCorrect: 0,
    showingAnswer: false,
  };
}

export function startGame(state: GameState): GameState {
  return {
    ...state,
    phase: 'round1',
    currentRound: 1,
    currentQuestionIndex: 0,
    score: 0,
    answers: [],
    totalCorrect: 0,
    perfectScore: false,
    selectedBox: null,
    mysteryPrize: null,
    showingAnswer: false,
  };
}

export function submitAnswer(
  state: GameState,
  questionId: number,
  chosenIndex: number | null,
  correct: boolean,
  timeRemaining: number
): GameState {
  const currentConfig = state.phase === 'final' ? FINAL_ROUND_CONFIG : ROUND_CONFIGS[state.currentRound - 1];
  const pointsEarned = correct ? currentConfig.pointsPerCorrect : 0;

  const answer: PlayerAnswer = {
    questionId,
    chosenIndex,
    correct,
    timeRemaining,
  };

  return {
    ...state,
    score: state.score + pointsEarned,
    answers: [...state.answers, answer],
    totalCorrect: state.totalCorrect + (correct ? 1 : 0),
    showingAnswer: true,
  };
}

export function nextQuestion(state: GameState): GameState {
  const totalAnswered = state.answers.length;

  if (totalAnswered === 9) {
    return {
      ...state,
      phase: 'final',
      currentRound: 4,
      currentQuestionIndex: 0,
      showingAnswer: false,
    };
  }

  if (totalAnswered === 10) {
    const isPerfect = state.totalCorrect === TOTAL_QUESTIONS;
    const newScore = isPerfect ? state.score + PERFECT_SCORE_BONUS : state.score;

    if (isPerfect) {
      return {
        ...state,
        phase: 'mystery_boxes',
        score: newScore,
        perfectScore: true,
        showingAnswer: false,
      };
    }

    return {
      ...state,
      phase: 'results',
      perfectScore: false,
      showingAnswer: false,
    };
  }

  const newRound = Math.floor(totalAnswered / 3) + 1;
  const questionInRound = totalAnswered % 3;
  const phaseMap: Record<number, GamePhase> = { 1: 'round1', 2: 'round2', 3: 'round3' };

  return {
    ...state,
    phase: phaseMap[newRound] || state.phase,
    currentRound: newRound,
    currentQuestionIndex: questionInRound,
    showingAnswer: false,
  };
}

export function selectMysteryBox(state: GameState, boxIndex: number, prize: string): GameState {
  return {
    ...state,
    selectedBox: boxIndex,
    mysteryPrize: prize,
    phase: 'results',
  };
}

export function getCurrentRoundConfig(state: GameState) {
  if (state.phase === 'final') return FINAL_ROUND_CONFIG;
  if (state.currentRound >= 1 && state.currentRound <= 3) {
    return ROUND_CONFIGS[state.currentRound - 1];
  }
  return ROUND_CONFIGS[0];
}

export function getOverallQuestionNumber(state: GameState): number {
  return state.answers.length + 1;
}
