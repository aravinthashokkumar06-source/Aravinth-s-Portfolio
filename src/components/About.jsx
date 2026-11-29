import { useState } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Clock, 
  Lightbulb, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  ArrowUpRight, 
  Layers, 
  Cpu 
} from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function About() {
  const [viewFilter, setViewFilter] = useState('all');

  return (
    <section id="about" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 // ARCHITECT DOSSIER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Engineering Precision <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">& Real-World Discipline</span>
          </h2>
          <p className="max-w-2xl text-slate-400 text-sm sm:text-base">
            Combining rigorous Computer Science fundamentals with production internship experience, live client deliveries, and 24 months of operational resilience.
          </p>

          {/* Clean view filter pills */}
          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={() => {
                soundFX.playClick();
                setViewFilter('all');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                viewFilter === 'all'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'glass-panel text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              All Pillars
            </button>
            <button
              onClick={() => {
                soundFX.playClick();
                setViewFilter('academics');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                viewFilter === 'academics'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'glass-panel text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              Academics & Tech
            </button>
            <button
              onClick={() => {
                soundFX.playClick();
                setViewFilter('discipline');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                viewFilter === 'discipline'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'glass-panel text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              Operations & Soft Skills
            </button>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Bento Card 1: Core Engineering Foundations (md:col-span-8) */}
          {(viewFilter === 'all' || viewFilter === 'academics') && (
            <div 
              onMouseEnter={() => soundFX.playHover()}
              className={`glass-panel-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden group ${
                viewFilter === 'academics' ? 'md:col-span-12' : 'md:col-span-8'
              }`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
                <GraduationCap className="w-36 h-36 text-cyan-400" />
              </div>

              <div className="relative z-10 flex flex-col h-full justify-between space-y-6">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span>Academic Excellence & Fundamentals</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Computer Science Engineering Graduate
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed max-w-2xl font-normal">
                    Graduating with a Bachelor of Engineering in Computer Science & Engineering from <span className="text-white font-semibold">Sree Sowdambika College of Engineering</span> (2022–2026), maintaining an impressive <span className="text-cyan-400 font-bold">8.0 / 10 CGPA</span>. Specialized in Data Structures, Object-Oriented Architecture, Relational Databases, and Full-Stack Web Systems.
                  </p>
                </div>

                {/* Stat Pillars */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-4 border-t border-white/10">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                    <div className="font-mono text-2xl font-black text-cyan-300">8.0 / 10</div>
                    <div className="text-xs text-slate-400 font-medium mt-1">B.E. CSE CGPA</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                    <div className="font-mono text-2xl font-black text-blue-300">2022–2026</div>
                    <div className="text-xs text-slate-400 font-medium mt-1">Engineering Cohort</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 col-span-2 sm:col-span-1">
                    <div className="font-mono text-2xl font-black text-violet-300">Grade 'A'</div>
                    <div className="text-xs text-slate-400 font-medium mt-1">ADJP Certified</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bento Card 2: Live Client Delivery & MERN Stack (md:col-span-4) */}
          {(viewFilter === 'all' || viewFilter === 'academics') && (
            <div 
              onMouseEnter={() => soundFX.playHover()}
              className={`glass-panel-card p-6 rounded-3xl border border-white/10 relative overflow-hidden group flex flex-col justify-between ${
                viewFilter === 'academics' ? 'md:col-span-12' : 'md:col-span-4'
              }`}
            >
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  Live Production Internship
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed font-normal">
                  Completed intensive MERN internship at <span className="text-cyan-300 font-semibold">Innodha Technologies</span>, actively shipping live client features, integrating RESTful backend APIs, and deploying modern web applications using MongoDB, Express.js, React.js, and Node.js.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 mt-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Real-World Client Deployments</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>REST API Endpoint Architecture</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Git Collaboration & Agile Sprints</span>
                </div>
              </div>
            </div>
          )}

          {/* Bento Card 3: Real-World Discipline & Operations (md:col-span-5) */}
          {(viewFilter === 'all' || viewFilter === 'discipline') && (
            <div 
              onMouseEnter={() => soundFX.playHover()}
              className={`glass-panel-card p-6 sm:p-7 rounded-3xl border border-white/10 relative overflow-hidden group ${
                viewFilter === 'discipline' ? 'md:col-span-6' : 'md:col-span-5'
              }`}
            >
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  Workplace Discipline & Operations
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed font-normal">
                  Dedicated 2 consecutive years (2023–2025) as a Customer Operations & Billing Specialist in a fast-paced restaurant setting alongside full-time college coursework. Cultivated high-volume stress resilience, meticulous financial balancing, prompt customer empathy, and rigorous work ethics.
                </p>
              </div>

              <div className="mt-5 p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs font-mono text-amber-300 flex items-center gap-2.5">
                <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>24-month unbroken track record of operational reliability and punctuality.</span>
              </div>
            </div>
          )}

          {/* Bento Card 4: Soft Skills & Core Pillars (md:col-span-7) */}
          {(viewFilter === 'all' || viewFilter === 'discipline') && (
            <div 
              onMouseEnter={() => soundFX.playHover()}
              className={`glass-panel-card p-6 sm:p-7 rounded-3xl border border-white/10 relative overflow-hidden group ${
                viewFilter === 'discipline' ? 'md:col-span-6' : 'md:col-span-7'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4 text-violet-400" />
                  <span>Key Behavioral Competencies</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Engineered for High-Reliability Teams
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                      <span>Problem-Solving</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      Proven ability to diagnose root causes across client-side state and server microservices, implementing clean, maintainable, and bug-free code.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-violet-300">
                      <span className="w-2 h-2 rounded-full bg-violet-400" />
                      <span>Time Management</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      Demonstrated mastery in balancing rigorous engineering academics, internship sprint commitments, and outside operational roles with zero compromise.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
