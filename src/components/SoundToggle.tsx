'use client';
import { useSounds } from '@/hooks/useSounds';

export default function SoundToggle({ position = 'fixed' }: { position?: 'fixed' | 'inline' }) {
  const { muted, toggleMute } = useSounds();

  if (position === 'inline') {
    return (
      <button
        onClick={toggleMute}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm"
      >
        <span className="text-lg">{muted ? '🔇' : '🔊'}</span>
        <span className="text-white/50">{muted ? 'Sound Off' : 'Sound On'}</span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleMute}
      className="fixed top-3 right-3 z-50 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:text-white/80 hover:bg-white/20 transition-all text-lg"
      aria-label={muted ? 'Unmute' : 'Mute'}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  );
}
