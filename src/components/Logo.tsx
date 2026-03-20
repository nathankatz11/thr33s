'use client';

export default function Logo({ size = 'lg', hideSubtitle = false }: { size?: 'sm' | 'lg'; hideSubtitle?: boolean }) {
  const textSize = size === 'lg' ? 'text-7xl' : 'text-2xl sm:text-3xl';
  const subSize = size === 'lg' ? 'text-lg' : 'text-xs';

  return (
    <div className="text-center">
      <h1 className={`${textSize} font-black tracking-wider`}>
        <span className="text-white">THR</span>
        <span className="text-[#ffd700]">33</span>
        <span className="text-white">S</span>
      </h1>
      {!hideSubtitle && (
        <p className={`${subSize} text-[#b44aff] tracking-[0.3em] uppercase mt-1 font-semibold`}>
          Good Things Come In 3s
        </p>
      )}
    </div>
  );
}
