'use client';

interface AnswerButtonProps {
  index: number;
  text: string;
  onClick: () => void;
  disabled: boolean;
  state: 'default' | 'selected' | 'correct' | 'incorrect' | 'dimmed';
  imageUrl?: string;
}

export default function AnswerButton({ index, text, onClick, disabled, state }: AnswerButtonProps) {
  // imageUrl prop kept in interface for future use — images hidden for now
  const baseClasses =
    'w-full rounded-xl p-2.5 sm:p-4 text-left transition-all duration-300 border-2 flex items-center gap-3 sm:gap-4 min-h-[48px] sm:min-h-[64px]';

  const stateClasses = {
    default:
      'bg-white/5 border-white/20 hover:bg-white/10 hover:border-[#b44aff]/50 hover:scale-[1.02] cursor-pointer',
    selected: 'bg-[#b44aff]/20 border-[#b44aff] scale-[1.02]',
    correct: 'bg-[#00ff88]/20 border-[#00ff88] shadow-[0_0_20px_rgba(0,255,136,0.3)]',
    incorrect: 'bg-[#ff3355]/20 border-[#ff3355] shadow-[0_0_20px_rgba(255,51,85,0.3)]',
    dimmed: 'bg-white/5 border-white/10 opacity-50',
  };

  const numberColors = {
    default: 'bg-white/10 text-white',
    selected: 'bg-[#b44aff] text-white',
    correct: 'bg-[#00ff88] text-black',
    incorrect: 'bg-[#ff3355] text-white',
    dimmed: 'bg-white/10 text-white/50',
  };

  return (
    <button onClick={onClick} disabled={disabled} className={`${baseClasses} ${stateClasses[state]}`}>
      <div
        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-base sm:text-lg shrink-0 ${numberColors[state]}`}
      >
        {index + 1}
      </div>
      <span className={`text-base sm:text-lg font-semibold ${state === 'dimmed' ? 'text-white/50' : 'text-white'}`}>{text}</span>
    </button>
  );
}
