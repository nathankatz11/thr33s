'use client';
import { useState, useEffect, useRef } from 'react';
import CountdownTimer from './CountdownTimer';

interface MysteryBoxesProps {
  prizes: [string, string, string];
  onSelect: (index: number, prize: string) => void;
}

export default function MysteryBoxes({ prizes, onSelect }: MysteryBoxesProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [timerActive, setTimerActive] = useState(true);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    setTimerActive(false);
    setTimeout(() => {
      setRevealed(true);
      setTimeout(() => onSelectRef.current(index, prizes[index]), 2000);
    }, 1000);
  };

  const handleTimeUp = () => {
    if (selected !== null) return;
    // Auto-select a random box if time runs out
    const randomIndex = Math.floor(Math.random() * 3);
    handleSelect(randomIndex);
  };

  const boxColors = ['from-[#b44aff]', 'from-[#ffd700]', 'from-[#00ff88]'];

  return (
    <div className="text-center animate-fadeIn">
      <h2 className="text-3xl font-black text-white mb-2">PERFECT SCORE!</h2>
      <p className="text-[#ffd700] text-lg mb-4 font-semibold">Choose 1 of 3 Boxes For Your Prize</p>
      <p className="text-white/50 text-sm mb-4">(Two Are Awful)</p>

      {/* 3-second timer per PDF spec */}
      {selected === null && (
        <div className="flex justify-center mb-6">
          <CountdownTimer
            duration={3}
            onTimeUp={handleTimeUp}
            isActive={timerActive}
            className="w-16 h-16 sm:w-20 sm:h-20"
          />
        </div>
      )}

      <div className="flex gap-6 justify-center">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            disabled={selected !== null}
            className={`relative w-32 h-40 rounded-2xl border-2 transition-all duration-500 ${
              selected === i
                ? 'scale-110 border-white'
                : selected !== null
                  ? 'opacity-40 scale-95'
                  : 'hover:scale-105 cursor-pointer border-white/30 hover:border-white/60'
            } bg-gradient-to-b ${boxColors[i]} to-transparent`}
          >
            <div className="flex flex-col items-center justify-center h-full">
              {revealed && selected === i ? (
                <span className="text-2xl animate-scaleIn px-2">{prizes[i]}</span>
              ) : (
                <>
                  <span className="text-5xl">📦</span>
                  <span className="text-white font-black text-xl mt-2">{i + 1}</span>
                </>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
