import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, ExternalLink, FileText, CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] glass-panel bg-[#030712]/98 border border-cyan-500/50 rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.25)] flex flex-col overflow-hidden text-left">
        
        {/* Modal Top Bar */}
        <div className="p-5 sm:px-8 border-b border-white/10 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>ARAVINTH A // OFFICIAL RESUME</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  VERIFIED
                </span>
              </h3>
              <p className="text-xs font-mono text-slate-400">
                PDF Document: Aravinth_A_Resume.pdf • Madurai, TN, India
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/Aravinth_A_Resume.pdf"
              download="Aravinth_A_Resume.pdf"
              onClick={() => soundFX.playSuccess()}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/20 transition-all flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href="/Aravinth_A_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex px-3 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white glass-panel border border-white/10 hover:border-white/20 items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Raw PDF</span>
            </a>

            <button
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white glass-panel border border-white/10 hover:border-cyan-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content: High-Fidelity Resume Dossier */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans text-slate-200">
          
          {/* Header Dossier */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                ARAVINTH A
              </h2>
              <div className="text-sm font-semibold text-cyan-400 mt-1">
                Associate Software Developer | MERN Stack Developer | Full Stack Developer
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 mt-3">
                <span>📍 Madurai, Tamil Nadu</span>
                <span>📞 +91 9361274408</span>
                <span>✉️ aravinthashokkumar06@gmail.com</span>
                <span>🔗 linkedin.com/in/a-aravinth-76b9172a4</span>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-500/20 pb-1">
              PROFESSIONAL SUMMARY
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Passionate and detail-oriented Computer Science Engineering graduate with hands-on internship experience in MERN Stack, JavaScript, and RESTful APIs. Proven ability to build, debug, and deploy responsive web applications into live production environments. Seeking an entry-level Associate Software Developer role to contribute to high-impact development teams.
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-500/20 pb-1">
              TECHNICAL SKILLS
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-bold text-white">MERN Stack & Runtime:</span>{' '}
                <span className="text-cyan-300">MongoDB, Express.js, React.js, Node.js</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-bold text-white">Programming Languages:</span>{' '}
                <span className="text-slate-300">JavaScript, Java, Python</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-bold text-white">Frontend Technologies:</span>{' '}
                <span className="text-slate-300">React.js, HTML5, CSS3, Responsive Design</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-bold text-white">Backend & APIs:</span>{' '}
                <span className="text-slate-300">Node.js, Express.js, RESTful APIs, Spring Boot</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-bold text-white">Databases:</span>{' '}
                <span className="text-slate-300">MongoDB, MySQL</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-bold text-white">Developer Tools:</span>{' '}
                <span className="text-slate-300">Git, GitHub, Postman, Antigravity</span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-500/20 pb-1">
              WORK EXPERIENCE
            </h4>
            
            {/* Innodha */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between text-sm font-bold text-white">
                <span>MERN Stack Developer Intern – Innodha Technologies, Madurai</span>
                <span className="text-xs font-mono text-cyan-400 font-normal">Sep–Nov 2026</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                <li>Developed responsive UI components, integrated backend RESTful APIs, and actively worked on live client projects, contributing to real-world application development and deployment.</li>
                <li>Assisted in designing, developing, and deploying full-stack web applications using MongoDB, Express.js, React.js, and Node.js.</li>
              </ul>
            </div>

            {/* Lamda */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between text-sm font-bold text-white">
                <span>Web Development Intern – Lamda Technologies</span>
                <span className="text-xs font-mono text-cyan-400 font-normal">Feb 2025</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                <li>Designed and developed responsive client web pages using HTML5, CSS3, and JavaScript; improved front-end UI performance and teamwork.</li>
              </ul>
            </div>

            {/* Restaurant */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between text-sm font-bold text-white">
                <span>Customer Operations & Billing Specialist (Part-Time) – Restaurant</span>
                <span className="text-xs font-mono text-cyan-400 font-normal">2023–2025</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                <li>Managed customer point-of-sale operations and communication for 2 years during college, cultivating time management and workplace discipline.</li>
              </ul>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-500/20 pb-1">
              PROJECTS
            </h4>
            
            <div className="space-y-1 text-xs">
              <div className="font-bold text-white text-sm">
                iSafety – AI-Powered Enterprise Safety Management
              </div>
              <div className="font-mono text-cyan-300">
                Flutter, Dart, Node.js, Express.js, PostgreSQL, REST APIs, Gemini AI
              </div>
              <p className="text-slate-300 pt-1">
                Engineered a full-stack enterprise safety management platform featuring permit-to-work automation, AI-driven dynamic hazard analysis, and streamlined approval workflows.
              </p>
            </div>

            <div className="space-y-1 text-xs">
              <div className="font-bold text-white text-sm">
                Smart Accident Detection & Emergency Alert System
              </div>
              <div className="font-mono text-cyan-300">
                Android, Java, GPS API, Sensors
              </div>
              <p className="text-slate-300 pt-1">
                Built an Android safety system detecting vehicular collisions via smartphone accelerometer, gyroscope, and GPS sensors, automatically dispatching emergency location alerts via email.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-500/20 pb-1">
              EDUCATION
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-bold text-white">
                <span>Bachelor of Engineering – Computer Science and Engineering</span>
                <span className="font-mono font-normal text-cyan-400">2022 – 2026</span>
              </div>
              <div className="text-slate-400">
                Sree Sowdambika College of Engineering, Aruppukottai | <span className="text-cyan-300 font-semibold">CGPA: 8/10</span>
              </div>

              <div className="flex justify-between font-bold text-white pt-2">
                <span>HSC (12th) – 75.6%</span>
                <span className="font-mono font-normal text-slate-400">2022</span>
              </div>
              <div className="text-slate-400">Devangar Boys Higher Secondary School</div>

              <div className="flex justify-between font-bold text-white pt-2">
                <span>SSLC (10th) – 85.4%</span>
                <span className="font-mono font-normal text-slate-400">2020</span>
              </div>
              <div className="text-slate-400">St. Joseph’s Carmel Matriculation School</div>
            </div>
          </div>

          {/* Certifications & Soft Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-500/20 pb-1">
                CERTIFICATIONS
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li><strong className="text-white">Java Full Stack Development</strong> – Besant Technologies (Mar–May 2026)</li>
                <li><strong className="text-white">NPTEL Course on Web Technology</strong> (July 2025)</li>
                <li><strong className="text-white">ADJP – CSC Computer Software College</strong> (Grade A, May–Sep 2022)</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-500/20 pb-1">
                SOFT SKILLS
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li><strong className="text-white">Problem-Solving:</strong> Diagnosing technical issues and implementing clean, efficient solutions.</li>
                <li><strong className="text-white">Time Management:</strong> Balancing academics, project milestones, and live deliverables.</li>
              </ul>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:px-8 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>SOURCE: ARAVINTH'S RESUME.PDF</span>
          <button
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
            className="text-cyan-400 hover:text-cyan-300"
          >
            [ Close Window ]
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
}
