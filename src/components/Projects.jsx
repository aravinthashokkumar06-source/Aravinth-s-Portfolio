import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  FolderGit2, 
  ExternalLink, 
  ShieldCheck, 
  AlertTriangle, 
  Cpu, 
  Sparkles, 
  Layers, 
  ChevronRight, 
  X, 
  Check, 
  Radio, 
  Smartphone, 
  Server, 
  Database, 
  Bot 
} from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  const projects = [
    {
      id: 'isafety',
      number: '01',
      title: 'iSafety – AI-Powered Enterprise Safety Management',
      subtitle: 'Next-Gen Industrial Safety & Permit Automation Platform',
      category: 'Enterprise Full Stack & AI',
      technologies: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs', 'Gemini AI'],
      summary:
        'Engineered a comprehensive full-stack enterprise safety management platform featuring automated permit-to-work (PTW) workflows, AI-driven dynamic hazard analysis, and hierarchical multi-tier authorization.',
      keyMetrics: [
        { label: 'Hazard Analysis', value: 'Gemini AI Powered' },
        { label: 'Workflow', value: 'Multi-Tier Permit Lifecycle' },
        { label: 'Database', value: 'PostgreSQL Relational Core' },
      ],
      features: [
        'Permit-To-Work (PTW) Automation: Eliminates paper trails with dynamic risk assessments and multi-tier approval stages.',
        'AI-Driven Dynamic Hazard Analysis: Integrated Gemini AI to analyze job hazard descriptions and suggest real-time preventive safety countermeasures.',
        'Streamlined Approval Workflows: Role-based hierarchy permitting managers, safety officers, and contractors to track permit status in real-time.',
        'Backend RESTful API: Built with Node.js & Express.js ensuring secure authentication and lightning-fast request resolution.',
        'Enterprise Relational Database: High-integrity PostgreSQL schema storing permit records, compliance audits, and hazard histories.',
      ],
      architectureDiagram: [
        { step: '01', title: 'Worker/Contractor Request', desc: 'Submits job details & hazard conditions via Flutter mobile interface' },
        { step: '02', title: 'Gemini AI Hazard Engine', desc: 'Analyzes hazards, rates risk severity, and recommends PPE & mitigation steps' },
        { step: '03', title: 'Node/Express REST Core', desc: 'Processes business rules, validates permissions, and enforces compliance protocols' },
        { step: '04', title: 'PostgreSQL Audit Store', desc: 'Stores timestamped immutable logs and safety records with full audit trail' },
        { step: '05', title: 'Supervisor Authorization', desc: 'Automated notification dispatch and digital permit approval stamp' },
      ],
      color: 'from-cyan-500 via-blue-600 to-indigo-600',
      badgeColor: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10',
      glowColor: 'rgba(6, 182, 212, 0.25)',
      gradientBg: 'from-cyan-950/40 to-blue-950/20',
    },
    {
      id: 'accident-detection',
      number: '02',
      title: 'Smart Accident Detection & Emergency Alert System',
      subtitle: 'IoT-Sensory Mobile Lifesaver Application',
      category: 'Mobile Systems & IoT Sensors',
      technologies: ['Android', 'Java', 'GPS API', 'Smartphone Sensors', 'SMTP / Email API'],
      summary:
        'Built an Android safety system detecting vehicular collisions via smartphone accelerometer and gyroscope sensors, automatically dispatching high-priority emergency location alerts via email.',
      keyMetrics: [
        { label: 'Sensor Processing', value: 'Accelerometer & Gyro' },
        { label: 'Coordinates', value: 'Real-Time GPS API' },
        { label: 'Dispatch', value: 'Automated Email Alert' },
      ],
      features: [
        'Real-Time Collision Detection: Constantly monitors abrupt G-force deceleration and angular tilting using hardware accelerometer & gyroscope.',
        'Dynamic Threshold Calibration: Implemented mathematical filtering algorithms to eliminate false positives during normal braking or phone drops.',
        'GPS-Based Location Tracking: Extracts exact latitude and longitude coordinates and generates direct Google Maps navigational links.',
        'Automated Emergency Alerts: Automatically dispatches pre-configured distress emails containing victim location to registered emergency contacts.',
        'Emergency Cancellation Timer: 15-second abort countdown window allowing the driver to cancel benign impacts before dispatch.',
      ],
      architectureDiagram: [
        { step: '01', title: 'Continuous Sensor Polling', desc: 'Hardware accelerometer & gyroscope monitor 3-axis velocity vectors' },
        { step: '02', title: 'Impact Heuristics Filter', desc: 'Identifies sudden decelerations exceeding collision shock threshold' },
        { step: '03', title: 'Countdown Abort Window', desc: '15-second audible countdown allows user to cancel false alarms' },
        { step: '04', title: 'GPS Location Acquisition', desc: 'Queries high-accuracy Android Location Services for geographic coordinates' },
        { step: '05', title: 'Emergency Alert Broadcast', desc: 'Asynchronously sends distress emails with interactive map coordinates' },
      ],
      color: 'from-violet-500 via-purple-600 to-pink-600',
      badgeColor: 'text-violet-300 border-violet-500/40 bg-violet-500/10',
      glowColor: 'rgba(168, 85, 247, 0.25)',
      gradientBg: 'from-violet-950/40 to-purple-950/20',
    },
  ];

  const handleOpenModal = (project) => {
    soundFX.playClick();
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    soundFX.playClick();
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 uppercase tracking-widest">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>04 // FEATURED ENGINEERING PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Production Systems <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">& Critical Solutions</span>
          </h2>
          <p className="max-w-2xl text-slate-400 text-sm sm:text-base">
            High-impact software engineered with modern full-stack architectures, sensor processing, and AI integrations.
          </p>
        </div>

        {/* Project Cards Stack */}
        <div className="space-y-12">
          {projects.map((proj) => (
            <div
              key={proj.id}
              onMouseEnter={() => soundFX.playHover()}
              className="glass-panel rounded-3xl border border-white/10 hover:border-cyan-500/40 overflow-hidden transition-all duration-300 relative group"
            >
              {/* Subtle background gradient glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${proj.gradientBg} opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none`} />

              <div className="relative p-6 sm:p-10 lg:p-12 z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left: Project Details (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Top meta tags */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-cyan-400 text-sm font-bold tracking-widest">
                      PROJECT // {proj.number}
                    </span>
                    <span className={`text-xs font-mono px-3 py-0.5 rounded-full border ${proj.badgeColor}`}>
                      {proj.category}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm font-mono text-slate-400 mt-1">
                      {proj.subtitle}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {proj.summary}
                  </p>

                  {/* Key Metrics Bento */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {proj.keyMetrics.map((metric) => (
                      <div key={metric.label} className="p-3 rounded-xl bg-white/5 border border-white/5">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          {metric.label}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5 truncate">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Technologies Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-3 py-1 rounded-lg bg-black/40 border border-white/10 text-slate-300 group-hover:border-cyan-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => handleOpenModal(proj)}
                      className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:shadow-lg hover:shadow-cyan-500/20 transition-all flex items-center gap-2 group/btn"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>View Technical Architecture & Features</span>
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>

                {/* Right: Futuristic Visual & Architecture Preview (5 cols) */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="relative rounded-2xl glass-panel p-6 border border-white/15 overflow-hidden shadow-2xl">
                    
                    {/* Header bar */}
                    <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-mono text-slate-400">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>SYS_STATUS: ACTIVE</span>
                      </div>
                      <span>ID: {proj.id.toUpperCase()}</span>
                    </div>

                    {/* Interactive Workflow Snapshot */}
                    <div className="py-4 space-y-3">
                      <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                        Workflow Pipeline:
                      </div>
                      {proj.architectureDiagram.slice(0, 3).map((item, i) => (
                        <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl bg-white/5 border border-white/5">
                          <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                            {item.step}
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-white">{item.title}</div>
                            <div className="text-[11px] text-slate-400 leading-tight mt-0.5">{item.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom pill */}
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>VERIFIED RESUME PROJECT</span>
                      <button
                        onClick={() => handleOpenModal(proj)}
                        className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                      >
                        Deep Dive <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Technical Architecture Deep-Dive Modal - Rendered via Portal at document.body with z-[100] */}
      {selectedProject && typeof document !== 'undefined' && createPortal(
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseModal();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-3xl glass-panel rounded-3xl border border-cyan-500/50 shadow-[0_0_50px_rgba(6,182,212,0.25)] max-h-[90vh] flex flex-col bg-[#030712]/98 text-left overflow-hidden">
            
            {/* Modal Sticky Header - Always visible with title and prominent close button */}
            <div className="p-5 sm:px-8 border-b border-white/10 flex items-center justify-between bg-slate-950/90 flex-shrink-0">
              <div className="space-y-1 pr-4">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 uppercase tracking-widest">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>TECHNICAL DEEP-DIVE // {selectedProject.number}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                  {selectedProject.title}
                </h3>
              </div>

              {/* Prominent Close Button */}
              <button
                onClick={handleCloseModal}
                className="clean-btn p-2.5 rounded-2xl glass-panel border border-white/15 text-slate-300 hover:text-white hover:border-cyan-400 hover:bg-cyan-500/10 transition-colors flex-shrink-0 cursor-pointer"
                title="Close modal (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-grow">
              
              {/* Subtitle & Category */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <span className="text-xs sm:text-sm font-mono text-slate-400">
                  {selectedProject.subtitle}
                </span>
                <span className={`text-xs font-mono px-3 py-1 rounded-full border ${selectedProject.badgeColor}`}>
                  {selectedProject.category}
                </span>
              </div>

              {/* Technology Badges */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Tech Stack Integration:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* System Architecture Flow */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-mono uppercase tracking-wider text-slate-200 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>End-to-End System Architecture & Data Flow</span>
                </h4>
                <div className="space-y-2.5">
                  {selectedProject.architectureDiagram.map((step) => (
                    <div
                      key={step.step}
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5"
                    >
                      <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/15 px-2.5 py-1 rounded-lg flex-shrink-0">
                        STEP {step.step}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-white">{step.title}</div>
                        <div className="text-xs text-slate-300 mt-0.5 leading-relaxed font-normal">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Highlights List */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-mono uppercase tracking-wider text-slate-200 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Core Capabilities & Feature Specifications</span>
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="font-normal">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Modal Bottom Bar */}
            <div className="p-4 sm:px-8 border-t border-white/10 flex items-center justify-between bg-slate-950/80 flex-shrink-0">
              <span className="text-xs font-mono text-slate-500">
                PRESS ESC OR CLICK OUTSIDE TO CLOSE
              </span>
              <button
                onClick={handleCloseModal}
                className="clean-btn px-6 py-2 rounded-xl text-xs font-bold font-mono text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 transition-all cursor-pointer shadow-md"
              >
                Close Specification
              </button>
            </div>

          </div>
        </div>,
        document.body
      )}

    </section>
  );
}
