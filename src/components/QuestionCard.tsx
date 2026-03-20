'use client';

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  text: string;
  isFinal?: boolean;
  imageUrl?: string;
}

export default function QuestionCard({ questionNumber, totalQuestions, text, isFinal, imageUrl }: QuestionCardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto animate-fadeIn flex-1 min-h-0 flex flex-col justify-center">
      <div className="text-center mb-1">
        <span
          className={`text-xs sm:text-sm font-bold tracking-widest uppercase ${isFinal ? 'text-[#ffd700]' : 'text-[#b44aff]'}`}
        >
          {isFinal ? '⚡ FINAL QUESTION ⚡' : `Question ${questionNumber} of ${totalQuestions}`}
        </span>
      </div>
      <div
        className={`rounded-2xl p-3 sm:p-6 text-center border ${
          isFinal
            ? 'bg-gradient-to-b from-[#3d2800]/60 to-[#1a0033]/60 border-[#ffd700]/30'
            : 'bg-gradient-to-b from-[#2a1050]/60 to-[#1a0033]/60 border-[#b44aff]/30'
        }`}
        style={{ backdropFilter: 'blur(10px)' }}
      >
        {/* Images hidden for now — data preserved in questions.ts */}
        <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white leading-tight">{text}</h2>
      </div>
    </div>
  );
}
