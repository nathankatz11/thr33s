'use client';
import { useState } from 'react';
import { registerPlayer } from '@/lib/player';

interface PlayerSetupProps {
  onComplete: (name: string) => void;
}

export default function PlayerSetup({ onComplete }: PlayerSetupProps) {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 1) return;
    registerPlayer(trimmed);
    onComplete(trimmed);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0015]/95">
      <div className="text-center animate-scaleIn max-w-sm w-full px-4">
        <h1 className="text-5xl font-black tracking-wider mb-2">
          <span className="text-white">THR</span>
          <span className="text-[#ffd700]">33</span>
          <span className="text-white">S</span>
        </h1>
        <p className="text-[#b44aff] text-sm tracking-[0.3em] uppercase mb-8 font-semibold">
          Good Things Come In 3s
        </p>

        <div className="glass-card p-6">
          <p className="text-white text-lg font-bold mb-4">What&apos;s your name?</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              maxLength={20}
              autoFocus
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-center text-lg font-semibold placeholder:text-white/30 focus:outline-none focus:border-[#b44aff] transition-colors"
            />
            <button
              type="submit"
              disabled={name.trim().length < 1}
              className="px-8 py-3 bg-gradient-to-r from-[#b44aff] to-[#8b2fc9] text-white font-bold rounded-full hover:scale-105 transition-transform disabled:opacity-30 disabled:hover:scale-100"
            >
              Let&apos;s Play!
            </button>
          </form>
          <p className="text-white/30 text-xs mt-4">
            Your scores will be saved locally
          </p>
        </div>
      </div>
    </div>
  );
}
