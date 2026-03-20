'use client';
import { useEffect, useState, useRef } from 'react';

interface RoundBannerProps {
  roundName: string;
  roundNumber: number;
  onComplete: () => void;
}

export default function RoundBanner({ roundName, roundNumber, onComplete }: RoundBannerProps) {
  const [visible, setVisible] = useState(true);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onCompleteRef.current(), 500);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0a0015]/90 transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="text-center animate-scaleIn">
        <div className="text-[#b44aff] text-xl font-bold tracking-[0.3em] uppercase mb-4">
          {roundNumber <= 3 ? `Round ${roundNumber} of 3` : 'The Final Question'}
        </div>
        <div
          className="text-6xl md:text-8xl font-black text-white"
          style={{ textShadow: '0 0 40px rgba(180, 74, 255, 0.5)' }}
        >
          {roundName}
        </div>
        {roundNumber <= 3 && (
          <div className="text-[#ffd700] text-lg mt-4 font-semibold">3 Questions &bull; 6 Seconds Each</div>
        )}
        {roundNumber > 3 && (
          <>
            <div className="text-[#ffd700] text-lg mt-4 font-semibold">
              3 Choices &bull; 3 Seconds
            </div>
            <div className="text-[#ff3355] text-sm mt-2 font-semibold animate-pulse">⚡ Only 3 Seconds! ⚡</div>
          </>
        )}
      </div>
    </div>
  );
}
