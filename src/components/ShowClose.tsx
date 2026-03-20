'use client';
import { useEffect, useState, useRef } from 'react';

interface ShowCloseProps {
  score: number;
  onComplete: () => void;
}

export default function ShowClose({ score, onComplete }: ShowCloseProps) {
  const [visible, setVisible] = useState(true);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onCompleteRef.current(), 500);
    }, 7500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0a0015] transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="text-center animate-fadeIn">
        <h1 className="text-6xl md:text-7xl font-black tracking-wider mb-4">
          <span className="text-white">THR</span>
          <span className="text-[#ffd700]">33</span>
          <span className="text-white">S</span>
        </h1>
        <p className="text-[#b44aff] text-xl tracking-[0.3em] uppercase font-semibold mb-8">
          Good Things Come In 3s
        </p>

        <div className="glass-card p-6 inline-block mb-6">
          <p className="text-white/50 text-sm uppercase tracking-wider mb-2">Your Score</p>
          <div
            className="text-[#ffd700] text-5xl font-black"
            style={{ textShadow: '0 0 30px rgba(255, 215, 0, 0.4)' }}
          >
            {score}
          </div>
        </div>

        <p className="text-white/40 text-sm mt-4">
          Collect points every time you play.
        </p>
        <p className="text-white/30 text-xs mt-2">
          Daily Winners &bull; 30 Day Champions &bull; 3 Month Legends &bull; 333 Day Masters
        </p>

        <p className="text-white/20 text-xs mt-8 tracking-widest uppercase">EYEBOOGIE CONTENT</p>
      </div>
    </div>
  );
}
