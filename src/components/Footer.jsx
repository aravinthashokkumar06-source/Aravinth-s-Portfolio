import { useState, useEffect } from 'react';
import { ArrowUp, Heart, Terminal, Sparkles, MapPin, Mail, Phone } from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { soundFX } from '../utils/sound';

export default function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(Math.max(currentProgress, 0), 100));
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Live IST Clock
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setIstTime(new Intl.DateTimeFormat('en-IN', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const scrollToTop = () => {
    soundFX.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#02040a] z-10 text-slate-400 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-cyan-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10 items-start">
          
          {/* Identity & Bio (5 cols) */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 p-[1px]">
                <div className="w-full h-full bg-[#030712] rounded-[7px] flex items-center justify-center font-mono font-bold text-cyan-400 text-xs">
                  A
                </div>
              </div>
              <span className="font-heading font-bold text-lg text-white">
                ARAVINTH A
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Associate Software Developer & Full Stack MERN Engineer. Dedicated to architecting robust web applications, responsive user interfaces, and automated backend systems.
            </p>

            {/* Live IST Clock */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl glass-panel border border-white/10 text-xs font-mono text-cyan-300">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Madurai, India (IST):</span>
              <span className="text-white font-bold">{istTime || 'Loading...'}</span>
            </div>
          </div>

          {/* Quick Navigation (3 cols) */}
          <div className="md:col-span-3 space-y-3 text-left">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-300 font-bold">
              NAVIGATION
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <a href="#about" onClick={() => soundFX.playClick()} className="hover:text-cyan-400 transition-colors">
                  // About Me
                </a>
              </li>
              <li>
                <a href="#skills" onClick={() => soundFX.playClick()} className="hover:text-cyan-400 transition-colors">
                  // Technical Stack
                </a>
              </li>
              <li>
                <a href="#experience" onClick={() => soundFX.playClick()} className="hover:text-cyan-400 transition-colors">
                  // Experience Timeline
                </a>
              </li>
              <li>
                <a href="#projects" onClick={() => soundFX.playClick()} className="hover:text-cyan-400 transition-colors">
                  // Featured Projects
                </a>
              </li>
              <li>
                <a href="#education" onClick={() => soundFX.playClick()} className="hover:text-cyan-400 transition-colors">
                  // Education & Certifications
                </a>
              </li>
              <li>
                <a href="#contact" onClick={() => soundFX.playClick()} className="hover:text-cyan-400 transition-colors">
                  // Transmission Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Socials (4 cols) */}
          <div className="md:col-span-4 space-y-3 text-left">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-300 font-bold">
              DIRECT REACH
            </div>
            <div className="space-y-2 text-xs">
              <a
                href="mailto:aravinthashokkumar06@gmail.com"
                className="flex items-center gap-2 p-2.5 rounded-xl glass-panel border border-white/5 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span className="truncate">aravinthashokkumar06@gmail.com</span>
              </a>
              <a
                href="tel:+919361274408"
                className="flex items-center gap-2 p-2.5 rounded-xl glass-panel border border-white/5 hover:border-blue-400/40 text-slate-300 hover:text-blue-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>+91 9361274408</span>
              </a>
              <a
                href="https://linkedin.com/in/a-aravinth-76b9172a4"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl glass-panel border border-white/5 hover:border-violet-400/40 text-slate-300 hover:text-violet-300 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-violet-400" />
                <span>linkedin.com/in/a-aravinth-76b9172a4</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            <span>ALL SYSTEMS SECURE & OPTIMIZED</span>
            <span className="text-slate-600">•</span>
            <span>&copy; {new Date().getFullYear()} ARAVINTH A</span>
          </div>

          {/* Back to top circular trigger */}
          <button
            onClick={scrollToTop}
            onMouseEnter={() => soundFX.playHover()}
            title="Scroll to Top"
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-all group"
          >
            <span>BACK TO TOP</span>
            <div className="relative w-5 h-5 flex items-center justify-center">
              <svg className="w-5 h-5 -rotate-90">
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  className="stroke-slate-800"
                  strokeWidth="2"
                  fill="none"
                />
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  className="stroke-cyan-400 transition-all duration-150"
                  strokeWidth="2"
                  strokeDasharray="50"
                  strokeDashoffset={50 - (scrollProgress * 50) / 100}
                  fill="none"
                />
              </svg>
              <ArrowUp className="w-3 h-3 absolute group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
