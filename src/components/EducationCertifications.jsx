import { useState } from 'react';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink, 
  ShieldCheck, 
  FileCheck 
} from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function EducationCertifications() {
  const educationList = [
    {
      degree: 'Bachelor of Engineering – Computer Science and Engineering',
      institution: 'Sree Sowdambika College of Engineering, Aruppukottai',
      period: '2022 – 2026',
      score: 'CGPA: 8.0 / 10',
      status: 'Final Year Cohort',
      details:
        'Comprehensive computer science education covering Data Structures, Algorithms, Software Engineering, Database Systems, Computer Networks, and Web Technologies.',
      highlights: ['CGPA 8.0/10 Strong Standing', 'Core CS Fundamentals', 'Team Project Lead'],
      color: 'from-cyan-500 to-blue-600',
      badgeColor: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
    },
    {
      degree: 'Higher Secondary Certificate (HSC – 12th)',
      institution: 'Devangar Boys Higher Secondary School',
      period: '2022',
      score: 'Score: 75.6%',
      status: 'Completed',
      details: 'Completed higher secondary education in Mathematics, Physics, Chemistry, and Computer Science.',
      highlights: ['Mathematics & Science Focus', 'Foundational Logic Building'],
      color: 'from-blue-500 to-indigo-600',
      badgeColor: 'text-blue-300 border-blue-500/30 bg-blue-500/10',
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC – 10th)',
      institution: "St. Joseph's Carmel Matriculation School",
      period: '2020',
      score: 'Score: 85.4%',
      status: 'Distinction',
      details: 'Completed matriculation secondary education with high academic distinction.',
      highlights: ['85.4% Distinction', 'Academic Excellence'],
      color: 'from-indigo-500 to-violet-600',
      badgeColor: 'text-indigo-300 border-indigo-500/30 bg-indigo-500/10',
    },
  ];

  const certificationsList = [
    {
      title: 'Java Full Stack Development',
      issuer: 'Besant Technologies',
      period: 'Mar 2026 – May 2026',
      badge: 'Full Stack Certified',
      description:
        'Comprehensive professional training covering Core Java, Advanced Java, Spring Boot, React.js, REST APIs, and MySQL.',
      topics: ['Core & Advanced Java', 'Spring Boot REST APIs', 'React.js Frontend', 'MySQL RDBMS', 'Full-Stack Integration'],
      color: 'from-amber-500 to-orange-600',
      badgeColor: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
    },
    {
      title: 'NPTEL Course on Web Technology',
      issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
      period: 'July 2025',
      badge: '12-Week Rigorous Course',
      description:
        'Rigorous 12-week national certification curriculum focused on HTML, CSS, JavaScript, responsive web architectures, and client-server protocols.',
      topics: ['HTML5 & Semantic Web', 'CSS3 Layouts & Flex/Grid', 'JavaScript Programming', 'Responsive UI Design'],
      color: 'from-emerald-500 to-teal-600',
      badgeColor: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    },
    {
      title: 'Advanced Diploma in Java Programming (ADJP)',
      issuer: 'CSC Computer Software College',
      period: 'May 2022 – Sep 2022',
      badge: "Grade 'A' Distinction",
      description:
        'In-depth diploma curriculum covering logic building, algorithmic thinking, data structures, and object-oriented programming principles in Java.',
      topics: ['Logic Building', 'Data Structures & Algorithms', 'Object-Oriented Programming (OOP)', 'Grade: A Achieved'],
      color: 'from-violet-500 to-purple-600',
      badgeColor: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
    },
  ];

  return (
    <section id="education" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>05 // CREDENTIALS & ACADEMICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Education <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">& Industry Certifications</span>
          </h2>
          <p className="max-w-2xl text-slate-400 text-sm sm:text-base">
            Verified academic milestones and industry training programs validating deep technical competency.
          </p>
        </div>

        {/* Dual Column Grid: Education & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Column 1: Formal Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Academic Journey</h3>
                <p className="text-xs font-mono text-slate-400">Computer Science & Schooling Milestones</p>
              </div>
            </div>

            <div className="space-y-5">
              {educationList.map((edu) => (
                <div
                  key={edu.degree}
                  onMouseEnter={() => soundFX.playHover()}
                  className="glass-panel-card p-6 rounded-2xl border border-white/10 hover:border-cyan-500/40 relative group transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${edu.badgeColor}`}>
                      {edu.score}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {edu.degree}
                  </h4>
                  <div className="text-xs text-slate-400 mt-1 font-medium">
                    {edu.institution}
                  </div>

                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {edu.details}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap gap-2">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Industry Certifications */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-400/30 flex items-center justify-center text-violet-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Professional Certifications</h3>
                <p className="text-xs font-mono text-slate-400">Industry Training & National Accreditations</p>
              </div>
            </div>

            <div className="space-y-5">
              {certificationsList.map((cert) => (
                <div
                  key={cert.title}
                  onMouseEnter={() => soundFX.playHover()}
                  className="glass-panel-card p-6 rounded-2xl border border-white/10 hover:border-violet-500/40 relative group transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${cert.badgeColor}`}>
                      {cert.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-violet-400" />
                      {cert.period}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                    {cert.title}
                  </h4>
                  <div className="text-xs text-slate-400 mt-1 font-medium">
                    {cert.issuer}
                  </div>

                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap gap-2">
                    {cert.topics.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
