'use client';
import { useState, useCallback, useEffect } from 'react';
import { sounds } from '@/lib/sounds';

export function useSounds() {
  // Default to muted — user opts in to sound
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('thr33s-muted');
    if (saved !== null) {
      setMuted(saved !== 'false');
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted(prev => {
      const next = !prev;
      localStorage.setItem('thr33s-muted', String(next));
      return next;
    });
  }, []);

  const play = useCallback((sound: keyof typeof sounds) => {
    if (muted) return;
    if (typeof sounds[sound] === 'function') {
      (sounds[sound] as () => void)();
    }
  }, [muted]);

  return { muted, toggleMute, play };
}
