'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import CountdownTimer from '@/components/CountdownTimer';
import QuestionCard from '@/components/QuestionCard';
import AnswerButton from '@/components/AnswerButton';
import RoundBanner from '@/components/RoundBanner';
import ScoreBar from '@/components/ScoreBar';
import MysteryBoxes from '@/components/MysteryBoxes';
import ShowOpen from '@/components/ShowOpen';
import PreFinalScreen from '@/components/PreFinalScreen';
import NameDrawer from '@/components/NameDrawer';
import ShowClose from '@/components/ShowClose';
import PlayerSetup from '@/components/PlayerSetup';
import SoundToggle from '@/components/SoundToggle';
import {
  createInitialState,
  startGame,
  submitAnswer,
  nextQuestion,
  selectMysteryBox,
  getCurrentRoundConfig,
} from '@/lib/game-engine';
import { getGameQuestions } from '@/lib/questions';
import { getRandomPrizes, MAX_SCORE, TOTAL_QUESTIONS } from '@/lib/constants';
import { getPlayer, recordGame } from '@/lib/player';
import { useSounds } from '@/hooks/useSounds';
import type { GameState, Question } from '@/lib/types';

type ViewState =
  | 'player_setup'
  | 'show_open'
  | 'round_banner'
  | 'question'
  | 'answer_reveal'
  | 'pre_final'
  | 'mystery_boxes'
  | 'name_drawer'
  | 'show_close'
  | 'results';

export default function GamePage() {
  const router = useRouter();
  const { play } = useSounds();
  const [gameState, setGameState] = useState<GameState>(createInitialState());
  const [questions, setQuestions] = useState<Question[]>([]);
  const [viewState, setViewState] = useState<ViewState>('player_setup');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timerActive, setTimerActive] = useState(false);
  const [lastRound, setLastRound] = useState(0);
  const [prizes] = useState(() => getRandomPrizes());
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [tooltipIndex, setTooltipIndex] = useState<number | null>(null);
  const [scoreRecorded, setScoreRecorded] = useState(false);
  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  // Check if player exists on mount
  useEffect(() => {
    const player = getPlayer();
    if (player) {
      setViewState('show_open');
    }
    setQuestions(getGameQuestions());
  }, []);

  const currentQuestion = questions[activeQuestionIndex];
  const roundConfig = getCurrentRoundConfig(gameState);
  const overallQNum = activeQuestionIndex + 1;

  // Player setup complete
  const handlePlayerSetupComplete = useCallback(() => {
    setViewState('show_open');
  }, []);

  // SHOW OPEN (14 SEC) completes → start game
  const handleShowOpenComplete = useCallback(() => {
    play('gameStart');
    const newState = startGame(createInitialState());
    setGameState(newState);
    setLastRound(1);
    setViewState('round_banner');
  }, [play]);

  const handleRoundBannerComplete = useCallback(() => {
    play('roundStart');
    setActiveQuestionIndex(gameStateRef.current.answers.length);
    setViewState('question');
    setTimerActive(true);
    setSelectedAnswer(null);
  }, [play]);

  const advanceGame = useCallback(
    (state: GameState) => {
      const next = nextQuestion(state);
      setGameState(next);
      setSelectedAnswer(null);

      if (next.phase === 'final') {
        setViewState('pre_final');
        return;
      }

      if (next.phase === 'mystery_boxes') {
        play('perfectScore');
        setViewState('name_drawer');
        return;
      }

      if (next.phase === 'results') {
        setViewState('show_close');
        return;
      }

      const newRound = next.currentRound;
      if (newRound !== lastRound) {
        setLastRound(newRound);
        setViewState('round_banner');
        setTimerActive(false);
      } else {
        setActiveQuestionIndex(next.answers.length);
        setViewState('question');
        setTimerActive(true);
      }
    },
    [lastRound, play]
  );

  const handlePreFinalComplete = useCallback(() => {
    setLastRound(4);
    setViewState('round_banner');
  }, []);

  const handleAnswer = useCallback(
    (choiceIndex: number) => {
      if (!currentQuestion || selectedAnswer !== null) return;

      setSelectedAnswer(choiceIndex);
      setTimerActive(false);

      const correct = choiceIndex === currentQuestion.correctIndex;
      play(correct ? 'correct' : 'incorrect');
      const newState = submitAnswer(gameStateRef.current, currentQuestion.id, choiceIndex, correct, 0);
      setGameState(newState);
      setViewState('answer_reveal');

      setTimeout(() => {
        advanceGame(newState);
      }, 1500);
    },
    [currentQuestion, selectedAnswer, advanceGame, play]
  );

  const handleTimeUp = useCallback(() => {
    if (!currentQuestion || selectedAnswer !== null) return;

    play('timeUp');
    setSelectedAnswer(-1);
    setTimerActive(false);

    const newState = submitAnswer(gameStateRef.current, currentQuestion.id, null, false, 0);
    setGameState(newState);
    setViewState('answer_reveal');

    setTimeout(() => {
      advanceGame(newState);
    }, 1500);
  }, [currentQuestion, selectedAnswer, advanceGame, play]);

  const handleNameDrawerComplete = useCallback(() => {
    setViewState('mystery_boxes');
  }, []);

  const handleMysteryBoxSelect = useCallback(
    (index: number, prize: string) => {
      const next = selectMysteryBox(gameState, index, prize);
      setGameState(next);
      setViewState('show_close');
    },
    [gameState]
  );

  const handleShowCloseComplete = useCallback(() => {
    // Record the game score for the player
    if (!scoreRecorded) {
      recordGame(
        gameStateRef.current.score,
        gameStateRef.current.totalCorrect,
        gameStateRef.current.perfectScore,
        gameStateRef.current.mysteryPrize
      );
      setScoreRecorded(true);
    }
    setViewState('results');
  }, [scoreRecorded]);

  const getAnswerState = (index: number): 'default' | 'selected' | 'correct' | 'incorrect' | 'dimmed' => {
    if (viewState !== 'answer_reveal') return selectedAnswer === index ? 'selected' : 'default';
    if (!currentQuestion) return 'default';
    if (index === currentQuestion.correctIndex) return 'correct';
    if (index === selectedAnswer) return 'incorrect';
    return 'dimmed';
  };

  const muteButton = <SoundToggle />;

  // === PLAYER SETUP ===
  if (viewState === 'player_setup') {
    return <PlayerSetup onComplete={handlePlayerSetupComplete} />;
  }

  // === SHOW OPEN (14 SEC) ===
  if (viewState === 'show_open') {
    return (
      <>
        {muteButton}
        <ShowOpen onComplete={handleShowOpenComplete} />
      </>
    );
  }

  // === SHOW CLOSE (8 SEC) ===
  if (viewState === 'show_close') {
    return (
      <>
        {muteButton}
        <ShowClose score={gameState.score} onComplete={handleShowCloseComplete} />
      </>
    );
  }

  // === RESULTS ===
  if (viewState === 'results') {
    return (
      <main className="flex flex-col items-center justify-center min-h-[100dvh] px-4 py-12">
        {muteButton}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#b44aff]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center gap-6 max-w-lg w-full animate-fadeIn">
          <Logo size="sm" />

          <div className="text-center">
            <h2 className="text-4xl font-black text-white mb-2">
              {gameState.perfectScore ? 'PERFECT!' : gameState.totalCorrect >= 7 ? 'Great Job!' : 'Nice Try!'}
            </h2>
            <div
              className="text-6xl font-black text-[#ffd700] my-4"
              style={{ textShadow: '0 0 30px rgba(255,215,0,0.4)' }}
            >
              {gameState.score}
            </div>
            <p className="text-white/50">out of {MAX_SCORE} possible points</p>
          </div>

          <div className="glass-card p-6 w-full">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white/60">Correct Answers</span>
              <span className="text-[#00ff88] font-bold">
                {gameState.totalCorrect} / {TOTAL_QUESTIONS}
              </span>
            </div>
            <div className="flex gap-1.5 justify-center relative">
              {gameState.answers.map((a, i) => {
                const q = questions.find((q) => q.id === a.questionId);
                return (
                  <div key={i} className="relative">
                    <div
                      onClick={() => setTooltipIndex(tooltipIndex === i ? null : i)}
                      onMouseEnter={() => setTooltipIndex(i)}
                      onMouseLeave={() => setTooltipIndex(null)}
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer transition-transform hover:scale-125 ${
                        a.correct ? 'bg-[#00ff88]/20 text-[#00ff88]' : 'bg-[#ff3355]/20 text-[#ff3355]'
                      }`}
                    >
                      {a.correct ? '✓' : '✗'}
                    </div>
                    {tooltipIndex === i && q && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 rounded-xl bg-[#1a1a2e]/95 border border-white/10 backdrop-blur-sm shadow-xl z-50 pointer-events-none">
                        <p className="text-white/80 text-xs font-semibold mb-1.5">Q{i + 1}: {q.text}</p>
                        <p className="text-xs">
                          <span className="text-white/40">Your answer: </span>
                          <span className={a.correct ? 'text-[#00ff88]' : 'text-[#ff3355]'}>
                            {a.chosenIndex !== null ? q.choices[a.chosenIndex] : 'No answer (timed out)'}
                          </span>
                        </p>
                        {!a.correct && (
                          <p className="text-xs mt-1">
                            <span className="text-white/40">Correct: </span>
                            <span className="text-[#00ff88]">{q.choices[q.correctIndex]}</span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {gameState.mysteryPrize && (
            <div className="glass-card p-6 w-full text-center animate-scaleIn">
              <p className="text-[#ffd700] font-bold mb-2">Mystery Box Prize:</p>
              <p className="text-2xl">{gameState.mysteryPrize}</p>
            </div>
          )}

          <div className="glass-card p-4 w-full text-center">
            <p className="text-white/40 text-sm">
              Registered Players Collect Points Every Time They Play
            </p>
            <p className="text-white/30 text-xs mt-1">
              Daily Winners &bull; 30 Day Champions &bull; 3 Month Legends &bull; 333 Day Masters
            </p>
          </div>

          <div className="flex gap-3 flex-wrap justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-gradient-to-r from-[#b44aff] to-[#8b2fc9] text-white font-bold rounded-full hover:scale-105 transition-transform"
            >
              Play Again
            </button>
            <button
              onClick={() => router.push('/leaderboard')}
              className="px-6 py-3 border border-[#b44aff]/30 text-[#b44aff] font-bold rounded-full hover:scale-105 hover:bg-[#b44aff]/10 transition-all"
            >
              View Stats
            </button>
          </div>

          <button
            onClick={() => router.push('/')}
            className="text-white/40 hover:text-white/60 text-sm transition-colors"
          >
            Back to Home
          </button>
        </div>
      </main>
    );
  }

  // === MAIN GAME SCREEN ===
  return (
    <main className="flex flex-col items-center h-[100dvh] px-4 pt-[env(safe-area-inset-top,8px)] pb-[env(safe-area-inset-bottom,8px)] overflow-hidden">
      {muteButton}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#b44aff]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Landscape warning */}
      <div className="landscape-warning">
        <span className="text-4xl">📱</span>
        <p className="text-white text-xl font-bold">Rotate Your Device</p>
        <p className="text-white/50 text-sm">THR33S plays best in portrait</p>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-lg w-full h-full">
        {/* Fixed top section */}
        <div className="shrink-0 w-full flex flex-col items-center mt-1">
          <Logo size="sm" hideSubtitle />

          <ScoreBar
            score={gameState.score}
            maxScore={MAX_SCORE}
            currentRound={gameState.currentRound}
            questionInRound={gameState.currentQuestionIndex}
          />
        </div>

        {/* Round Banner */}
        {viewState === 'round_banner' && (
          <RoundBanner
            roundName={roundConfig.name}
            roundNumber={gameState.phase === 'final' ? 4 : gameState.currentRound}
            onComplete={handleRoundBannerComplete}
          />
        )}

        {/* Pre-Final */}
        {viewState === 'pre_final' && (
          <PreFinalScreen
            totalCorrectSoFar={gameState.totalCorrect}
            onComplete={handlePreFinalComplete}
          />
        )}

        {/* Name Drawer */}
        {viewState === 'name_drawer' && (
          <NameDrawer onComplete={handleNameDrawerComplete} />
        )}

        {/* Mystery Boxes */}
        {viewState === 'mystery_boxes' && (
          <MysteryBoxes prizes={prizes} onSelect={handleMysteryBoxSelect} />
        )}

        {/* Question + Answers */}
        {(viewState === 'question' || viewState === 'answer_reveal') && currentQuestion && (
          <div className="flex flex-col items-center w-full flex-1 min-h-0 mt-1 sm:mt-2 relative">
            <div className="shrink-0">
              <CountdownTimer
                key={activeQuestionIndex}
                duration={roundConfig.timePerQuestion}
                onTimeUp={handleTimeUp}
                isActive={timerActive}
              />
            </div>

            <div className="mt-1 sm:mt-2 w-full flex-1 min-h-0 flex flex-col justify-center">
              <QuestionCard
                questionNumber={overallQNum}
                totalQuestions={TOTAL_QUESTIONS}
                text={currentQuestion.text}
                isFinal={gameState.phase === 'final'}
                imageUrl={currentQuestion.imageUrl}
              />
            </div>

            <div className="shrink-0 w-full max-w-2xl space-y-2 sm:space-y-3 mt-2 sm:mt-3 pb-2">
              {currentQuestion.choices.map((choice, i) => (
                <AnswerButton
                  key={i}
                  index={i}
                  text={choice}
                  onClick={() => handleAnswer(i)}
                  disabled={selectedAnswer !== null}
                  state={getAnswerState(i)}
                  imageUrl={currentQuestion.choiceImages?.[i]}
                />
              ))}
            </div>

            {viewState === 'answer_reveal' && selectedAnswer === -1 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-[#ff3355] font-bold text-2xl animate-shake bg-[#0a0015]/80 px-6 py-3 rounded-xl">
                  Time&apos;s Up!
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
