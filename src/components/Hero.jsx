import { useState, useEffect } from 'react';
import { 
  ArrowDown, 
  Download, 
  ExternalLink, 
  Sparkles, 
  MapPin, 
  Code2, 
  Terminal, 
  CheckCircle2, 
  ChevronRight, 
  FileCode2, 
  Activity, 
  Layers 
} from 'lucide-react';
import HeroThreeD from './HeroThreeD';
import { soundFX } from '../utils/sound';

export default function Hero({ onOpenResume }) {
  const titles = [
    'MERN Stack Developer',
    'Full Stack Developer',
    'Associate Software Developer',
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState('identity');

  useEffect(() => {
    const currentFullText = titles[titleIndex];
    const typingSpeed = isDeleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentFullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hero Content (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            
            {/* Top Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="tracking-wide">OPEN FOR ASSOCIATE SOFTWARE ENGINEER ROLES</span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="hidden sm:flex items-center gap-1 text-slate-400">
                <MapPin className="w-3 h-3 text-cyan-400" />
                Madurai, India
              </span>
            </div>

            {/* Main Name & Titles */}
            <div className="space-y-2 w-full">
              <div className="text-xs sm:text-sm font-mono tracking-widest text-slate-400 uppercase flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Associate Software Developer</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                ARAVINTH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500">A</span>
              </h1>

              {/* Dynamic Typewriter */}
              <div className="h-8 sm:h-10 flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-semibold font-mono text-slate-200">
                <span className="text-cyan-400 font-bold">&gt;</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300">
                  {displayText}
                </span>
                <span className="w-2 h-5 sm:h-6 bg-cyan-400 inline-block animate-pulse rounded-sm" />
              </div>
            </div>

            {/* Clear Summary Paragraph */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
              Passionate Computer Science Engineering graduate with proven internship experience building <span className="text-white font-medium">MERN stack</span> applications, writing modular <span className="text-cyan-300 font-medium">RESTful APIs</span>, and deploying live client projects. Focused on crafting reliable, scalable, and beautifully engineered user experiences.
            </p>

            {/* Core Tech Stack Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
              <span className="px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                React.js 19
              </span>
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                Node.js & Express
              </span>
              <span className="px-3 py-1 rounded-lg bg-green-500/10 border border-green-500/30 text-green-300">
                MongoDB & MySQL
              </span>
              <span className="px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300">
                JavaScript ES6+
              </span>
              <span className="px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/30 text-violet-300">
                Spring Boot Java
              </span>
            </div>

            {/* Functional CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3 w-full">
              {/* Explore Work */}
              <a
                href="#projects"
                onClick={() => soundFX.playClick()}
                onMouseEnter={() => soundFX.playHover()}
                className="clean-btn px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:scale-[1.02] flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore My Work</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Download Resume Button */}
              <a
                href="/Aravinth_A_Resume.pdf"
                download="Aravinth_A_Resume.pdf"
                onClick={() => soundFX.playSuccess()}
                onMouseEnter={() => soundFX.playHover()}
                className="clean-btn px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 glass-panel border border-cyan-500/40 hover:border-cyan-400 hover:text-white hover:bg-cyan-500/10 flex items-center gap-2 group cursor-pointer"
              >
                <Download className="w-4 h-4 text-cyan-400 group-hover:translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </a>

              {/* Let's Connect */}
              <a
                href="#contact"
                onClick={() => soundFX.playClick()}
                onMouseEnter={() => soundFX.playHover()}
                className="clean-btn px-5 py-3.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white glass-panel border border-white/10 hover:border-white/30 flex items-center gap-2 cursor-pointer"
              >
                <span>Let's Connect</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Interactive Terminal with Switchable Tabs */}
            <div className="w-full pt-3">
              <div className="rounded-2xl glass-panel border border-white/10 overflow-hidden text-xs font-mono shadow-2xl">
                {/* Terminal Header & Tabs */}
                <div className="bg-slate-950/90 px-4 py-2 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          soundFX.playClick();
                          setActiveTab('identity');
                        }}
                        className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                          activeTab === 'identity'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        identity.ts
                      </button>
                      <button
                        onClick={() => {
                          soundFX.playClick();
                          setActiveTab('internships');
                        }}
                        className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                          activeTab === 'internships'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        experience.json
                      </button>
                      <button
                        onClick={() => {
                          soundFX.playClick();
                          setActiveTab('deploy');
                        }}
                        className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                          activeTab === 'deploy'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        deploy.sh
                      </button>
                    </div>
                  </div>

                  <span className="text-[10px] text-cyan-400/80 uppercase hidden sm:inline">
                    STATUS: ONLINE
                  </span>
                </div>

                {/* Tab Content */}
                <div className="p-4 bg-[#030712]/90 space-y-1 text-slate-300 overflow-x-auto min-h-[135px]">
                  {activeTab === 'identity' && (
                    <>
                      <p><span className="text-violet-400">export const</span> <span className="text-cyan-300">engineer</span> = &#123;</p>
                      <p className="pl-4"><span className="text-slate-400">name:</span> <span className="text-emerald-300">"ARAVINTH A"</span>,</p>
                      <p className="pl-4"><span className="text-slate-400">degree:</span> <span className="text-emerald-300">"B.E. Computer Science & Engineering (CGPA: 8.0/10)"</span>,</p>
                      <p className="pl-4"><span className="text-slate-400">baseLocation:</span> <span className="text-emerald-300">"Madurai, Tamil Nadu, India"</span>,</p>
                      <p className="pl-4"><span className="text-slate-400">focus:</span> <span className="text-amber-300">"Full Stack Web Development & High-Impact Systems"</span></p>
                      <p>&#125;;</p>
                    </>
                  )}

                  {activeTab === 'internships' && (
                    <>
                      <p><span className="text-violet-400">&#123;</span></p>
                      <p className="pl-4"><span className="text-slate-400">"productionInternship":</span> &#123;</p>
                      <p className="pl-8"><span className="text-slate-400">"company":</span> <span className="text-emerald-300">"Innodha Technologies"</span>,</p>
                      <p className="pl-8"><span className="text-slate-400">"role":</span> <span className="text-emerald-300">"MERN Stack Developer Intern"</span>,</p>
                      <p className="pl-8"><span className="text-slate-400">"deliverables":</span> [<span className="text-cyan-300">"Live Client Projects"</span>, <span className="text-cyan-300">"REST APIs"</span>, <span className="text-cyan-300">"Deployments"</span>]</p>
                      <p className="pl-4">&#125;</p>
                      <p><span className="text-violet-400">&#125;</span></p>
                    </>
                  )}

                  {activeTab === 'deploy' && (
                    <>
                      <p className="text-slate-400"># Verify build and start production server</p>
                      <p><span className="text-emerald-400">$</span> git pull origin main</p>
                      <p><span className="text-emerald-400">$</span> npm run build <span className="text-slate-500"># Compiling client & microservices</span></p>
                      <p><span className="text-emerald-400">$</span> npm run start:prod</p>
                      <p className="text-cyan-300">&gt; System initialized: Listening on port 5173 [READY]</p>
                    </>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Visual & Interactive Hologram (5 cols) */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <HeroThreeD />
          </div>

        </div>

      </div>
    </section>
  );
}
