import { useState, useEffect } from 'react';
import { Terminal, Cpu, ShieldCheck } from 'lucide-react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statuses = [
    'INITIALIZING SYSTEM CORE...',
    'LOADING NEURAL NETWORKS & ASSETS...',
    'SYNCING MERN RUNTIME ENVIRONMENT...',
    'CONFIGURING RESTFUL API GATEWAYS...',
    'MOUNTING THREE.JS QUANTUM MATRIX...',
    'SYSTEM ONLINE: WELCOME TO ARAVINTH.DEV',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        const inc = Math.floor(Math.random() * 12) + 6;
        const next = Math.min(prev + inc, 100);

        if (next > 20 && next <= 40) setStatusIndex(1);
        else if (next > 40 && next <= 60) setStatusIndex(2);
        else if (next > 60 && next <= 80) setStatusIndex(3);
        else if (next > 80 && next < 100) setStatusIndex(4);
        else if (next === 100) setStatusIndex(5);

        return next;
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#030712] flex flex-col items-center justify-center p-6 text-slate-200 select-none">
      {/* Background cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      {/* Futuristic central HUD */}
      <div className="relative max-w-md w-full glass-panel p-8 rounded-2xl border border-cyan-500/30 glow-box-blue flex flex-col items-center text-center">
        {/* Hologram icon */}
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-400 shadow-inner">
            {progress < 100 ? (
              <Cpu className="w-8 h-8 animate-pulse text-cyan-400" />
            ) : (
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
            )}
          </div>
          <div className="absolute -inset-2 rounded-2xl border border-cyan-500/20 animate-ping pointer-events-none" />
        </div>

        {/* Title */}
        <div className="font-mono text-xs uppercase tracking-widest text-cyan-400/80 mb-2 flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5" />
          <span>CYBERNETIC_BOOT_SEQUENCE</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-4">
          ARAVINTH A
        </h2>

        {/* Progress percentage */}
        <div className="font-mono text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 mb-5">
          {progress}%
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-800/80 rounded-full h-2 p-0.5 border border-slate-700/60 overflow-hidden mb-4">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 transition-all duration-150 relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute top-0 right-0 bottom-0 w-2 bg-white blur-[1px] animate-pulse" />
          </div>
        </div>

        {/* Status ticker */}
        <div className="font-mono text-xs text-slate-400 h-6 flex items-center justify-center">
          <span className="text-cyan-400 mr-2">&gt;</span>
          <span>{statuses[statusIndex]}</span>
        </div>

        {/* Skip button for convenience */}
        <button
          onClick={onComplete}
          className="mt-6 text-xs font-mono text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-wider py-1 px-3 rounded border border-slate-800 hover:border-cyan-500/40"
        >
          [ Skip Intro ]
        </button>
      </div>
    </div>
  );
}
