import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Exactly 2.0s loader duration so all page elements and assets settle
    const timer = setTimeout(() => {
      setFading(true);
    }, 2000);

    const exitTimer = setTimeout(() => {
      onComplete();
    }, 2450);

    return () => {
      clearTimeout(timer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <div
      aria-label="Loading Sun Public School"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fafaf9] text-slate-800 transition-all duration-500 ease-out ${
        fading ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle Warm Backdrop Ambient Glow */}
      <div className="absolute w-96 h-96 rounded-full bg-[#fff5eb] blur-3xl pointer-events-none" />

      <div className="relative flex flex-col items-center text-center px-4">
        
        {/* 21st.dev Style Circular SVG Progress Loader */}
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center mb-6">
          {/* Animated SVG Circular Track & Orbit Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
            {/* Background Track Circle */}
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="3.5"
            />
            {/* Primary Spinning Stroke Ring (Exact Logo Blue #3969bb) */}
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#3969bb"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="326"
              strokeDashoffset="110"
              className="animate-[spin_1.8s_cubic-bezier(0.4,0,0.2,1)_infinite]"
            />
            {/* Secondary Accent Accent Tip (Exact Logo Orange #fa7908) */}
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#fa7908"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="326"
              strokeDashoffset="280"
              className="animate-[spin_1.2s_linear_infinite]"
            />
          </svg>

          {/* School Emblem Inside the Circular Loader */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-2 flex items-center justify-center bg-white shadow-sm border border-slate-100">
            <img
              src="/LOGO.webp"
              alt="Sun Public School Emblem"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Institution Brand Title */}
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-blue-950 mb-1">
          SUN PUBLIC SCHOOL
        </h1>
        <p className="text-xs uppercase tracking-widest text-[#fa7908] font-bold mb-4">
          Chandkhuri, Durg • CBSE Affiliation No. 3330215
        </p>

        {/* 2-Second Pulse Status Indicator */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-white px-3.5 py-1.5 rounded-full border border-slate-200/80 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#3969bb] animate-pulse" />
          <span>Entering Campus Portal...</span>
        </div>

      </div>
    </div>
  );
}
