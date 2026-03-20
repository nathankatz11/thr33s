import Link from 'next/link';
import Logo from '@/components/Logo';
import SoundToggle from '@/components/SoundToggle';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[100dvh] px-4 py-12">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#b44aff]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-lg w-full">
        <Logo size="lg" />

        <p className="text-white/60 text-center text-lg">
          Daily Live <span className="text-[#ffd700] font-bold">3&times;3</span> Minute Game Show
        </p>

        <Link href="/game">
          <button className="relative px-12 py-4 bg-gradient-to-r from-[#b44aff] to-[#8b2fc9] text-white text-xl font-black tracking-wider rounded-full animate-pulse-glow hover:scale-105 transition-transform duration-200 uppercase">
            Play Now
          </button>
        </Link>

        <Link href="/leaderboard" className="text-[#b44aff]/60 hover:text-[#b44aff] text-sm transition-colors tracking-wider uppercase">
          View Your Stats
        </Link>

        <div className="w-full space-y-4 mt-4">
          {[
            { icon: '🎯', title: '3 Rounds of 3', desc: 'Questions Get Harder Each Round' },
            { icon: '⏱️', title: 'You Have 3+3 Seconds', desc: '6 Seconds is Too Fast To Google' },
            { icon: '⭐', title: '3 Points Per Correct Answer', desc: 'Daily Winners, 30 Days, 3 Months & 333 Days' },
            { icon: '⚡', title: '3 Seconds For The Final', desc: 'The Hardest Question, The Least Time' },
            { icon: '📦', title: 'Perfect Score?', desc: 'Pick 1 of 3 Mystery Boxes (Two Are Awful)' },
          ].map((item, i) => (
            <div
              key={i}
              className="glass-card p-4 flex items-center gap-4 animate-slideUp"
              style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'backwards' }}
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="text-white font-bold">{item.title}</div>
                <div className="text-white/50 text-sm">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <span className="text-white/30 text-sm tracking-widest uppercase">Total Show Time</span>
          <div
            className="text-[#ffd700] text-4xl font-black"
            style={{ textShadow: '0 0 20px rgba(255, 215, 0, 0.3)' }}
          >
            3:33
          </div>
        </div>

        <SoundToggle position="inline" />

        <p className="text-white/20 text-xs mt-8">EYEBOOGIE CONTENT</p>
      </div>
    </main>
  );
}
