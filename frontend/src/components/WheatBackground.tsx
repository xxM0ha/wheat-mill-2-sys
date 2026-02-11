import { useMemo } from 'react';

const WheatBackground = () => {
  // Generate random wheat grains - reduced for performance
  const grains = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 20 + Math.random() * 30,
      delay: Math.random() * 3,
      duration: 6 + Math.random() * 4,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Static Gradient Circles - no animation for performance */}
      <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-br from-wheat-200 to-transparent rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-tl from-gold-200 to-transparent rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-1/2 left-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-gradient-radial from-wheat-100 to-transparent rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />

      {/* CSS-animated Wheat Grains - GPU accelerated */}
      {grains.map((grain) => (
        <div
          key={grain.id}
          className="absolute animate-float opacity-30"
          style={{
            left: `${grain.x}%`,
            top: `${grain.y}%`,
            width: grain.size,
            height: grain.size,
            animationDelay: `${grain.delay}s`,
            animationDuration: `${grain.duration}s`,
          }}
        >
          <svg viewBox="0 0 24 40" className="w-full h-full text-wheat-400">
            <ellipse cx="12" cy="8" rx="4" ry="7" fill="currentColor" />
            <ellipse cx="7" cy="13" rx="3" ry="5" fill="currentColor" transform="rotate(-30 7 13)" />
            <ellipse cx="17" cy="13" rx="3" ry="5" fill="currentColor" transform="rotate(30 17 13)" />
            <rect x="11" y="16" width="2" height="22" rx="1" fill="currentColor" opacity="0.7" />
          </svg>
        </div>
      ))}

      {/* Simple Static Wave at Bottom */}
      <svg
        className="absolute bottom-0 left-0 w-full h-16 sm:h-24 opacity-10"
        preserveAspectRatio="none"
        viewBox="0 0 1200 120"
      >
        <path
          d="M0,60 Q300,120 600,60 T1200,60 V120 H0 Z"
          fill="url(#waveGradient)"
        />
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e8bc5f" />
            <stop offset="50%" stopColor="#c48a2f" />
            <stop offset="100%" stopColor="#e8bc5f" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default WheatBackground;
