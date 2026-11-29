import { useState, useMemo } from 'react';
import { 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Wrench, 
  Sparkles, 
  Check, 
  Terminal, 
  Cpu, 
  Search, 
  Layers 
} from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'programming', label: 'Programming' },
    { id: 'frontend', label: 'Frontend & UI' },
    { id: 'backend', label: 'Backend & APIs' },
    { id: 'database', label: 'Databases' },
    { id: 'tools', label: 'Tools & Ecosystem' },
  ];

  const skills = [
    // Programming
    {
      name: 'JavaScript',
      category: 'programming',
      level: 'Core Expertise',
      icon: 'JS',
      color: 'from-amber-400 to-yellow-500',
      badgeColor: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
      description: 'ES6+, Async/Await, Promises, Closures, Event Loop, DOM Manipulation.',
    },
    {
      name: 'Java',
      category: 'programming',
      level: 'Advanced Trained',
      icon: 'JAVA',
      color: 'from-orange-500 to-red-500',
      badgeColor: 'text-orange-300 border-orange-500/30 bg-orange-500/10',
      description: 'Core & Advanced Java, OOP, Collections, Multithreading, ADJP Certified Grade A.',
    },
    {
      name: 'Python',
      category: 'programming',
      level: 'Proficient',
      icon: 'PY',
      color: 'from-blue-400 to-indigo-500',
      badgeColor: 'text-blue-300 border-blue-500/30 bg-blue-500/10',
      description: 'Scripting, Data structures, Logic building, Backend automation.',
    },

    // Frontend
    {
      name: 'React.js',
      category: 'frontend',
      level: 'Core Expertise',
      icon: 'REACT',
      color: 'from-cyan-400 to-blue-500',
      badgeColor: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
      description: 'Component Lifecycle, Custom Hooks, State Management, Virtual DOM, SPA architecture.',
    },
    {
      name: 'HTML5',
      category: 'frontend',
      level: 'Semantic Web',
      icon: 'HTML5',
      color: 'from-orange-500 to-amber-600',
      badgeColor: 'text-orange-300 border-orange-500/30 bg-orange-500/10',
      description: 'Semantic markup, SEO optimization, Modern web standards, Accessibility.',
    },
    {
      name: 'CSS3',
      category: 'frontend',
      level: 'Advanced Styling',
      icon: 'CSS3',
      color: 'from-blue-500 to-cyan-500',
      badgeColor: 'text-blue-300 border-blue-500/30 bg-blue-500/10',
      description: 'Flexbox, CSS Grid, Custom animations, Transitions, Modern UI styling.',
    },
    {
      name: 'Responsive Design',
      category: 'frontend',
      level: 'Cross-Device',
      icon: 'UI/UX',
      color: 'from-emerald-400 to-teal-500',
      badgeColor: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
      description: 'Mobile-first design, adaptive layouts, fluid typography, touch optimization.',
    },

    // Backend
    {
      name: 'Node.js',
      category: 'backend',
      level: 'Server Runtime',
      icon: 'NODE',
      color: 'from-emerald-500 to-green-600',
      badgeColor: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
      description: 'Asynchronous event-driven architecture, NPM ecosystem, microservices.',
    },
    {
      name: 'Express.js',
      category: 'backend',
      level: 'API Framework',
      icon: 'EX',
      color: 'from-slate-400 to-zinc-500',
      badgeColor: 'text-slate-300 border-slate-500/30 bg-slate-500/10',
      description: 'Routing, Custom middleware, Error handling, REST service architecture.',
    },
    {
      name: 'RESTful APIs',
      category: 'backend',
      level: 'Integration',
      icon: 'REST',
      color: 'from-violet-500 to-purple-600',
      badgeColor: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
      description: 'CRUD operations, JSON contract design, status codes, API security & auth.',
    },
    {
      name: 'Spring Boot',
      category: 'backend',
      level: 'Enterprise Java',
      icon: 'SPRING',
      color: 'from-green-500 to-emerald-600',
      badgeColor: 'text-green-300 border-green-500/30 bg-green-500/10',
      description: 'Dependency Injection, Spring MVC, REST controllers, Hibernate/JPA principles.',
    },

    // Database
    {
      name: 'MongoDB',
      category: 'database',
      level: 'NoSQL Database',
      icon: 'MONGO',
      color: 'from-emerald-500 to-lime-600',
      badgeColor: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
      description: 'Mongoose ODM, Document modeling, aggregation pipelines, schema validation.',
    },
    {
      name: 'MySQL',
      category: 'database',
      level: 'Relational RDBMS',
      icon: 'SQL',
      color: 'from-blue-600 to-sky-700',
      badgeColor: 'text-blue-300 border-blue-500/30 bg-blue-500/10',
      description: 'Relational schemas, SQL queries, JOINs, indexing, normalization, ACID transactions.',
    },

    // Tools
    {
      name: 'Git',
      category: 'tools',
      level: 'Version Control',
      icon: 'GIT',
      color: 'from-red-500 to-orange-600',
      badgeColor: 'text-red-300 border-red-500/30 bg-red-500/10',
      description: 'Branching, merging, conflict resolution, rebase, clean commit history.',
    },
    {
      name: 'GitHub',
      category: 'tools',
      level: 'Collaboration',
      icon: 'HUB',
      color: 'from-slate-300 to-slate-500',
      badgeColor: 'text-slate-200 border-slate-500/30 bg-slate-500/10',
      description: 'Repositories, Pull Requests, Code Reviews, Issue Tracking, CI/CD integrations.',
    },
    {
      name: 'Postman',
      category: 'tools',
      level: 'API Testing',
      icon: 'POST',
      color: 'from-orange-400 to-amber-500',
      badgeColor: 'text-orange-300 border-orange-500/30 bg-orange-500/10',
      description: 'Endpoint debugging, automated tests, environment variables, documentation.',
    },
    {
      name: 'Antigravity',
      category: 'tools',
      level: 'Agentic Dev',
      icon: 'AGY',
      color: 'from-cyan-400 to-violet-500',
      badgeColor: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
      description: 'AI-assisted development, workflow orchestration, automated software verification.',
    },
  ];

  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
      const matchesSearch =
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.level.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="skills" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>02 // CAPABILITY MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Technical Stack <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">& Production Tooling</span>
          </h2>
          <p className="max-w-2xl text-slate-400 text-sm sm:text-base">
            Carefully curated technologies applied across real-world internships, live client deployments, and modern full-stack development.
          </p>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 max-w-5xl mx-auto">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  soundFX.playClick();
                  setActiveCategory(cat.id);
                }}
                onMouseEnter={() => soundFX.playHover()}
                className={`clean-btn px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium cursor-pointer transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 font-semibold'
                    : 'glass-panel text-slate-300 hover:text-white hover:bg-white/5 border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. React, Java)..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl glass-panel border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-all"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              onMouseEnter={() => soundFX.playHover()}
              className="glass-panel-card p-5 rounded-3xl border border-white/10 hover:border-cyan-500/40 relative group flex flex-col justify-between transition-all duration-300"
            >
              {/* Card top row */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {/* High-tech Icon Badge */}
                  <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${skill.color} p-[1px] shadow-md group-hover:scale-105 transition-transform`}>
                    <div className="w-full h-full bg-[#030712] rounded-[15px] flex items-center justify-center font-mono font-bold text-xs text-white">
                      {skill.icon}
                    </div>
                  </div>

                  {/* Level Pill */}
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${skill.badgeColor}`}>
                    {skill.level}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed font-normal">
                    {skill.description}
                  </p>
                </div>
              </div>

              {/* Bottom decorative bar */}
              <div className="pt-3.5 mt-3.5 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="capitalize text-slate-400">{skill.category}</span>
                <span className="text-cyan-400/80 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  VERIFIED <Check className="w-3 h-3 text-emerald-400" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="py-12 text-center text-slate-400 font-mono text-sm">
            No matching technologies found for "{searchQuery}".
          </div>
        )}

        {/* Clean MERN Stack Architecture Visual Banner */}
        <div className="mt-12 glass-panel p-6 sm:p-7 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-blue-950/20 via-slate-900/40 to-violet-950/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 flex-shrink-0">
              <Terminal className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h4 className="text-sm sm:text-base font-bold text-white">
                MERN Stack & Full-Lifecycle Architecture
              </h4>
              <p className="text-xs text-slate-300 mt-0.5 font-normal">
                From responsive React single-page frontends to resilient Node.js / Express microservices and MongoDB schemas.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              ● Live Production Ready
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              ● Clean Code Standard
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
