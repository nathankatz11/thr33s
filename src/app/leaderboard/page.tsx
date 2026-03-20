'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import { getPlayer, getLeaderboard, getStreak } from '@/lib/player';
import type { PlayerData } from '@/lib/player';

export default function LeaderboardPage() {
  const router = useRouter();
  const [player, setPlayer] = useState<PlayerData | null>(null);
  const [stats, setStats] = useState<ReturnType<typeof getLeaderboard>>(null);
  const [streak, setStreak] = useState({ days: 0, startDate: '' });

  useEffect(() => {
    setPlayer(getPlayer());
    setStats(getLeaderboard());
    setStreak(getStreak());
  }, []);

  if (!player) {
    return (
      <main className="flex flex-col items-center justify-center min-h-[100dvh] px-4 py-12">
        <Logo size="lg" />
        <p className="text-white/50 mt-8 text-lg">No player data yet.</p>
        <button
          onClick={() => router.push('/')}
          className="mt-4 px-8 py-3 bg-gradient-to-r from-[#b44aff] to-[#8b2fc9] text-white font-bold rounded-full"
        >
          Play First!
        </button>
      </main>
    );
  }

  const recentGames = [...player.games].reverse().slice(0, 10);

  return (
    <main className="flex flex-col items-center min-h-[100dvh] px-4 py-8">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#b44aff]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-lg w-full">
        <Logo size="sm" />

        <h2 className="text-2xl font-black text-white">
          {player.profile.name}&apos;s Stats
        </h2>

        {/* Overview cards */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <div className="glass-card p-4 text-center">
            <p className="text-white/40 text-xs uppercase tracking-wider">Total Points</p>
            <p className="text-[#ffd700] text-3xl font-black mt-1">{stats?.allTime.totalPoints ?? 0}</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-white/40 text-xs uppercase tracking-wider">Games Played</p>
            <p className="text-[#b44aff] text-3xl font-black mt-1">{stats?.allTime.gamesPlayed ?? 0}</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-white/40 text-xs uppercase tracking-wider">Best Score</p>
            <p className="text-[#00ff88] text-3xl font-black mt-1">{stats?.allTime.bestScore ?? 0}</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-white/40 text-xs uppercase tracking-wider">Perfect Games</p>
            <p className="text-white text-3xl font-black mt-1">{stats?.allTime.perfectGames ?? 0}</p>
          </div>
        </div>

        {/* Streak */}
        {streak.days > 0 && (
          <div className="glass-card p-4 w-full text-center">
            <p className="text-white/40 text-xs uppercase tracking-wider">Current Streak</p>
            <p className="text-[#ffd700] text-2xl font-black mt-1">
              {streak.days} Day{streak.days !== 1 ? 's' : ''}
            </p>
          </div>
        )}

        {/* Milestones */}
        <div className="glass-card p-4 w-full">
          <p className="text-white/60 text-sm font-bold mb-3">Milestones</p>
          <div className="space-y-2">
            {[
              { label: '30 Day Champion', target: 30, unit: 'games' },
              { label: '3 Month Legend', target: 90, unit: 'games' },
              { label: '333 Day Master', target: 333, unit: 'games' },
            ].map((m) => {
              const progress = Math.min((stats?.allTime.gamesPlayed ?? 0) / m.target, 1);
              return (
                <div key={m.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-white/50">{m.label}</span>
                    <span className="text-white/30">{stats?.allTime.gamesPlayed ?? 0}/{m.target} {m.unit}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#b44aff] to-[#ffd700] transition-all duration-500"
                      style={{ width: `${progress * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent games */}
        {recentGames.length > 0 && (
          <div className="glass-card p-4 w-full">
            <p className="text-white/60 text-sm font-bold mb-3">Recent Games</p>
            <div className="space-y-2">
              {recentGames.map((g, i) => (
                <div key={i} className="flex justify-between items-center text-sm py-1 border-b border-white/5 last:border-0">
                  <span className="text-white/40">{g.date}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-white/60">{g.totalCorrect}/10</span>
                    <span className="text-[#ffd700] font-bold">{g.score} pts</span>
                    {g.perfectScore && <span className="text-xs">🏆</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={() => router.push('/game')}
            className="px-8 py-3 bg-gradient-to-r from-[#b44aff] to-[#8b2fc9] text-white font-bold rounded-full hover:scale-105 transition-transform"
          >
            Play Again
          </button>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 text-white/40 hover:text-white/60 text-sm transition-colors"
          >
            Home
          </button>
        </div>
      </div>
    </main>
  );
}
