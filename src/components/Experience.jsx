import { Briefcase, Calendar, MapPin, CheckCircle2, Building2, Sparkles, TrendingUp } from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function Experience() {
  const experiences = [
    {
      period: 'Sep – Nov 2026',
      title: 'MERN Stack Developer Intern',
      company: 'Innodha Technologies',
      location: 'Madurai, Tamil Nadu',
      type: 'Production Internship',
      status: 'Completed',
      color: 'from-cyan-500 to-blue-600',
      tagColor: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
      description:
        'Actively contributed to live client projects, taking responsibility for both frontend UI implementation and backend REST API integrations.',
      achievements: [
        'Developed modular, responsive UI components ensuring smooth cross-device accessibility and interactive states.',
        'Integrated backend RESTful APIs with Node.js and Express.js, handling asynchronous requests and JSON responses.',
        'Actively worked on live client projects, contributing directly to real-world application architecture, debugging, and production deployment.',
        'Assisted in designing, developing, and deploying full-stack web applications utilizing MongoDB, Express.js, React.js, and Node.js.',
      ],
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'RESTful APIs', 'Live Deployment'],
    },
    {
      period: 'Feb 2025',
      title: 'Web Development Intern',
      company: 'Lamda Technologies',
      location: 'Tamil Nadu',
      type: 'Frontend Internship',
      status: 'Completed',
      color: 'from-violet-500 to-purple-600',
      tagColor: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
      description:
        'Engineered responsive web client pages, optimized client-side rendering speed, and collaborated in cross-functional agile sprints.',
      achievements: [
        'Designed and developed responsive client web pages using standard HTML5, modern CSS3 styling, and JavaScript logic.',
        'Improved front-end UI performance, clean code readability, and streamlined DOM manipulation.',
        'Collaborated effectively within a team environment, practicing version control etiquette and rapid iterative development.',
      ],
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'Team Collaboration'],
    },
    {
      period: '2023 – 2025',
      title: 'Customer Operations & Billing Specialist',
      company: 'Hospitality & Restaurant Enterprise',
      location: 'Madurai, Tamil Nadu',
      type: 'Part-Time (During College)',
      status: '2 Years Operational Tenure',
      color: 'from-amber-500 to-orange-600',
      tagColor: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
      description:
        'Managed point-of-sale customer billing and operations for 2 consecutive years alongside university engineering coursework, demonstrating exceptional resilience and discipline.',
      achievements: [
        'Managed customer point-of-sale (POS) operations and clear communication under high-volume, time-sensitive dining hours.',
        'Cultivated superior workplace discipline, meticulous cash/digital reconciliation accuracy, and interpersonal conflict resolution.',
        'Demonstrated remarkable time management by flawlessly balancing academic milestones with regular operational shifts.',
      ],
      skills: ['POS Operations', 'Customer Relations', 'Time Management', 'Workplace Discipline', 'Multi-tasking'],
    },
  ];

  return (
    <section id="experience" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5" />
            <span>03 // PROFESSIONAL TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Work Experience <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">& Industry Trajectory</span>
          </h2>
          <p className="max-w-2xl text-slate-400 text-sm sm:text-base">
            Demonstrated technical excellence across software engineering internships and 2 years of proven operational discipline.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute top-0 bottom-0 left-4 md:left-8 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-amber-500/50" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.title + exp.company}
                onMouseEnter={() => soundFX.playHover()}
                className="relative pl-12 md:pl-20 group"
              >
                {/* Timeline Node Badge */}
                <div className="absolute left-2 md:left-6 -translate-x-1/2 top-1.5 w-6 h-6 rounded-full bg-[#030712] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.6)] group-hover:scale-125 transition-transform z-10">
                  <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse" />
                </div>

                {/* Card Container */}
                <div className="glass-panel-card p-6 sm:p-8 rounded-2xl border border-white/10 group-hover:border-cyan-500/40 relative">
                  
                  {/* Top metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-mono px-3 py-1 rounded-full border ${exp.tagColor}`}>
                        {exp.type}
                      </span>
                      <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-mono text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Role and Company */}
                  <div className="mt-4 space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-medium text-cyan-400">
                      <Building2 className="w-4 h-4 text-slate-400" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Key Contributions */}
                  <div className="mt-4 space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Key Deliverables & Responsibilities:
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech / Competency Badges */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-400 mr-2">Skills Applied:</span>
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 group-hover:border-cyan-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
