import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/portfolioData';
import { ExternalLink, Sparkles, Check } from 'lucide-react';
import { GithubIcon } from './Icons';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Full-Stack' | 'Database / API' | 'Frontend'>('All');

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-sm font-mono uppercase tracking-wider text-sky-500 font-semibold px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Real-world web applications showcasing full-stack MERN engineering, relational MySQL architecture, and responsive UI craft.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {(['All', 'Full-Stack', 'Database / API', 'Frontend'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'glass-card text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group rounded-3xl glass-card border border-slate-200 dark:border-white/10 overflow-hidden shadow-lg hover:shadow-2xl hover:border-sky-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card Visual Header / Mockup Banner */}
                  <div className="relative h-48 sm:h-56 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 p-6 flex flex-col justify-between overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />
                    <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-sky-500/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
                    
                    {/* Top status pills */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          <Sparkles className="w-3 h-3" />
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Banner Card Mock Title */}
                    <div className="relative z-10 space-y-1">
                      <p className="text-xs font-mono text-sky-400 uppercase tracking-wider">
                        Full-Stack Architecture
                      </p>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-sky-300 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 space-y-5">
                    {/* Tagline & Description */}
                    <div>
                      <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-2">
                        {project.tagline}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Key Technical Highlights */}
                    <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-white/10">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                        Key Features:
                      </p>
                      <ul className="space-y-1.5">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Stats pills */}
                    {project.stats && (
                      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200/80 dark:border-white/10 text-center">
                        {project.stats.map((s, idx) => (
                          <div key={idx} className="p-2 rounded-lg bg-slate-100/70 dark:bg-slate-800/40">
                            <p className="text-[10px] text-slate-500 dark:text-slate-400">{s.label}</p>
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{s.value}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-6 py-4 bg-slate-50/80 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-sky-500 hover:bg-sky-400 transition-colors shadow-sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

              </motion.article>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
