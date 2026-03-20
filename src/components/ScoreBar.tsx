'use client';

interface ScoreBarProps {
  score: number;
  maxScore: number;
  currentRound: number;
  questionInRound: number;
}

export default function ScoreBar({ score, maxScore, currentRound, questionInRound }: ScoreBarProps) {
  return (
    <div className="w-full max-w-2xl mx-auto flex items-center justify-between px-4 py-1.5 sm:py-3">
      <div className="flex items-center gap-2">
        <span className="text-[#b44aff] text-xs sm:text-sm font-bold tracking-wider uppercase">Score</span>
        <span className="text-[#ffd700] text-xl sm:text-2xl font-black">{score}</span>
        <span className="text-white/30 text-xs sm:text-sm">/ {maxScore}</span>
      </div>
      <div className="flex gap-1 sm:gap-1.5">
        {Array.from({ length: 10 }).map((_, i) => {
          const questionIndex = (currentRound - 1) * 3 + questionInRound;
          const isCurrent = i === questionIndex;
          const isPast = i < questionIndex;
          return (
            <div
              key={i}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'bg-[#ffd700] shadow-[0_0_8px_rgba(255,215,0,0.5)] scale-125'
                  : isPast
                    ? 'bg-[#b44aff]'
                    : 'bg-white/20'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
