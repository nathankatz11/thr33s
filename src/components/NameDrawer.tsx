'use client';
import { useEffect, useState, useRef } from 'react';

interface NameDrawerProps {
  onComplete: () => void;
}

const FAKE_NAMES = [
  'Sarah M.', 'Jake T.', 'Priya K.', 'Marcus D.', 'Emily R.',
  'Carlos V.', 'Aisha N.', 'Tyler B.', 'Mei L.', 'Jordan P.',
  'Alexis W.', 'Chris H.', 'Fatima S.', 'Brandon G.', 'Sofia A.',
  'DeShawn J.', 'Olivia F.', 'Raj P.', 'Hannah M.', 'Liam C.',
  'Zoe K.', 'Andre W.', 'Grace T.', 'Noah B.', 'Ava L.',
  'Dylan R.', 'Mia H.', 'Ethan D.', 'Chloe S.', 'Mason J.',
  'You!',
];

export default function NameDrawer({ onComplete }: NameDrawerProps) {
  const [flippingName, setFlippingName] = useState('');
  const [winners, setWinners] = useState<string[]>([]);
  const [phase, setPhase] = useState<'flipping' | 'done'>('flipping');
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const shuffled = [...FAKE_NAMES].sort(() => Math.random() - 0.5);
    let flipIndex = 0;
    let winnerCount = 0;
    const selectedWinners: string[] = [];

    // Always make "You!" one of the 3 winners
    const youIndex = shuffled.indexOf('You!');
    if (youIndex > 15) {
      // Move "You!" to a visible position
      const swap = shuffled[12];
      shuffled[12] = 'You!';
      shuffled[youIndex] = swap;
    }

    const flipInterval = setInterval(() => {
      if (flipIndex >= shuffled.length || winnerCount >= 3) {
        clearInterval(flipInterval);
        setPhase('done');
        setTimeout(() => onCompleteRef.current(), 2000);
        return;
      }

      setFlippingName(shuffled[flipIndex]);

      // Select a winner roughly every 8-12 flips, always include "You!"
      const isYou = shuffled[flipIndex] === 'You!';
      const shouldWin = isYou || (winnerCount < 2 && flipIndex > 0 && flipIndex % (Math.floor(Math.random() * 4) + 6) === 0);

      if (shouldWin && winnerCount < 3) {
        setTimeout(() => {
          selectedWinners.push(shuffled[flipIndex]);
          setWinners([...selectedWinners]);
          winnerCount++;
        }, 300);
      }

      flipIndex++;
    }, 250);

    return () => clearInterval(flipInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0015]/95">
      <div className="text-center animate-fadeIn max-w-md w-full px-4">
        <div className="text-[#b44aff] text-lg tracking-[0.3em] uppercase font-bold mb-2">
          Perfect Score Name Drawer
        </div>
        <p className="text-white/50 text-sm mb-8">Selecting 3 Winners...</p>

        {/* Flipping name display */}
        <div className="glass-card p-6 mb-8">
          <div
            key={flippingName}
            className="text-white text-3xl font-black animate-scaleIn"
            style={{ textShadow: '0 0 20px rgba(180, 74, 255, 0.3)' }}
          >
            {flippingName || '...'}
          </div>
        </div>

        {/* Winners */}
        <div className="flex gap-4 justify-center">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-28 h-28 rounded-xl border-2 flex items-center justify-center transition-all duration-500 ${
                winners[i]
                  ? 'border-[#ffd700] bg-[#ffd700]/10 shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                  : 'border-white/20 bg-white/5'
              }`}
            >
              {winners[i] ? (
                <div className="text-center animate-scaleIn">
                  <div className="text-[#ffd700] text-2xl mb-1">🏆</div>
                  <div className="text-white text-sm font-bold">{winners[i]}</div>
                </div>
              ) : (
                <div className="text-white/30 text-3xl">?</div>
              )}
            </div>
          ))}
        </div>

        {phase === 'done' && (
          <p className="text-[#00ff88] text-lg font-bold mt-6 animate-fadeIn">
            Winners Selected!
          </p>
        )}
      </div>
    </div>
  );
}
