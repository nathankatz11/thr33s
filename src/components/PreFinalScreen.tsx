'use client';
import { useEffect, useState, useRef } from 'react';

interface PreFinalScreenProps {
  totalCorrectSoFar: number;
  onComplete: () => void;
}

export default function PreFinalScreen({ totalCorrectSoFar, onComplete }: PreFinalScreenProps) {
  const [visible, setVisible] = useState(true);
  const [simulatedCount, setSimulatedCount] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Simulate a player count that "answered all 9 correctly"
    // Randomize between 3 and 33 for flavor
    const count = totalCorrectSoFar === 9
      ? Math.floor(Math.random() * 30) + 3
      : Math.floor(Math.random() * 15) + 3;

    // Animate the count up
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      if (current >= count) {
        clearInterval(interval);
        setSimulatedCount(count);
      } else {
        setSimulatedCount(current);
      }
    }, 50);

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onCompleteRef.current(), 500);
    }, 4000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [totalCorrectSoFar]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0a0015]/95 transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="text-center animate-fadeIn">
        <div className="text-[#b44aff] text-lg tracking-[0.3em] uppercase font-bold mb-6">
          The Final Question
        </div>

        <div className="glass-card p-8 mb-8">
          <p className="text-white/60 text-sm uppercase tracking-wider mb-3">
            Players Who Answered All 9 Correctly
          </p>
          <div
            className="text-[#ffd700] text-7xl font-black"
            style={{ textShadow: '0 0 30px rgba(255, 215, 0, 0.4)' }}
          >
            {simulatedCount.toLocaleString()}
          </div>
        </div>

        <div className="text-[#ff3355] text-xl font-bold animate-pulse">
          ⚡ You Have Only 3 Seconds ⚡
        </div>
        <p className="text-white/40 text-sm mt-2">3 Choices. 3 Seconds. 3 Points.</p>
      </div>
    </div>
  );
}
