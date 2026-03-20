'use client';
import { useEffect, useState, useRef } from 'react';

interface CountdownTimerProps {
  duration: number;
  onTimeUp: () => void;
  isActive: boolean;
  size?: number;
  className?: string;
}

export default function CountdownTimer({ duration, onTimeUp, isActive, className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const onTimeUpRef = useRef(onTimeUp);
  onTimeUpRef.current = onTimeUp;
  const hasFireRef = useRef(false);

  useEffect(() => {
    setTimeLeft(duration);
    hasFireRef.current = false;
  }, [duration]);

  useEffect(() => {
    if (!isActive) return;
    if (timeLeft <= 0) {
      if (!hasFireRef.current) {
        hasFireRef.current = true;
        onTimeUpRef.current();
      }
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 0.1;
        if (next <= 0) {
          clearInterval(timer);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [isActive, timeLeft <= 0]);

  const progress = timeLeft / duration;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference * (1 - progress);

  const getColor = () => {
    if (progress > 0.5) return '#00ff88';
    if (progress > 0.25) return '#ffaa00';
    return '#ff3355';
  };

  const displayTime = Math.ceil(timeLeft);

  return (
    <div className={`relative inline-flex items-center justify-center ${className ?? 'w-20 h-20 sm:w-28 sm:h-28'}`}>
      <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke={getColor()}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-100"
          style={{ filter: `drop-shadow(0 0 8px ${getColor()})` }}
        />
      </svg>
      <span
        className="absolute text-2xl sm:text-4xl font-black"
        style={{ color: getColor(), textShadow: `0 0 20px ${getColor()}` }}
      >
        {displayTime}
      </span>
    </div>
  );
}
