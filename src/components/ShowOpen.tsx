'use client';
import { useEffect, useState, useRef } from 'react';

interface ShowOpenProps {
  onComplete: () => void;
}

export default function ShowOpen({ onComplete }: ShowOpenProps) {
  const [phase, setPhase] = useState<'logo' | 'tagline' | 'countdown' | 'go'>('logo');
  const [countdown, setCountdown] = useState(3);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Logo: 0-4s
    const t1 = setTimeout(() => setPhase('tagline'), 4000);
    // Tagline: 4-7s
    const t2 = setTimeout(() => setPhase('countdown'), 7000);
    // Countdown 3: 7-8s
    const t3 = setTimeout(() => setCountdown(2), 8000);
    // Countdown 2: 8-9s
    const t4 = setTimeout(() => setCountdown(1), 9000);
    // Countdown 1: 9-10s
    const t5 = setTimeout(() => setPhase('go'), 10000);
    // GO!: 10-14s then complete
    const t6 = setTimeout(() => onCompleteRef.current(), 14000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0015]">
      {phase === 'logo' && (
        <div className="text-center animate-scaleIn">
          <h1 className="text-8xl md:text-9xl font-black tracking-wider">
            <span className="text-white">THR</span>
            <span className="text-[#ffd700]">33</span>
            <span className="text-white">S</span>
          </h1>
          <div
            className="w-32 h-1 bg-[#b44aff] mx-auto mt-4 rounded-full"
            style={{ boxShadow: '0 0 20px rgba(180, 74, 255, 0.6)' }}
          />
        </div>
      )}

      {phase === 'tagline' && (
        <div className="text-center animate-fadeIn">
          <h1 className="text-6xl md:text-7xl font-black tracking-wider mb-4">
            <span className="text-white">THR</span>
            <span className="text-[#ffd700]">33</span>
            <span className="text-white">S</span>
          </h1>
          <p
            className="text-[#b44aff] text-2xl tracking-[0.3em] uppercase font-semibold animate-slideUp"
          >
            Good Things Come In 3s
          </p>
          <p className="text-white/40 text-sm mt-4 tracking-widest uppercase">Daily Live Game Show</p>
        </div>
      )}

      {phase === 'countdown' && (
        <div className="text-center">
          <p className="text-[#b44aff] text-xl tracking-[0.3em] uppercase font-semibold mb-8">
            Starting In
          </p>
          <div
            key={countdown}
            className="text-[#ffd700] text-9xl font-black animate-scaleIn"
            style={{ textShadow: '0 0 60px rgba(255, 215, 0, 0.5)' }}
          >
            {countdown}
          </div>
        </div>
      )}

      {phase === 'go' && (
        <div className="text-center animate-scaleIn">
          <div
            className="text-[#00ff88] text-8xl md:text-9xl font-black"
            style={{ textShadow: '0 0 60px rgba(0, 255, 136, 0.5)' }}
          >
            GO!
          </div>
        </div>
      )}
    </div>
  );
}
