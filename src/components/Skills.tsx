import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { 
  Atom, 
  Server, 
  Cpu, 
  Database, 
  Table2, 
  FileCode2, 
  Code2, 
  Palette, 
  Layout, 
  Layers, 
  Sparkles, 
  Smartphone, 
  Network, 
  Boxes, 
  HardDrive, 
  Workflow, 
  ShieldCheck, 
  Share2, 
  GitBranch, 
  Send, 
  Zap, 
  Terminal, 
  Cloud, 
  Package 
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Atom,
  Server,
  Cpu,
  Database,
  Table2,
  FileCode2,
  Code2,
  Palette,
  Layout,
  Layers,
  Sparkles,
  Smartphone,
  Network,
  Boxes,
  HardDrive,
  Workflow,
  ShieldCheck,
  Share2,
  GitBranch,
  Send,
  Zap,
  Terminal,
  Cloud,
  Package,
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<number | 'all'>('all');

  const displayedCategories = selectedCategory === 'all' 
    ? SKILL_CATEGORIES 
    : [SKILL_CATEGORIES[selectedCategory]];

  return (
    <section id="skills" className="py-24 relative bg-slate-100/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-sm font-mono uppercase tracking-wider text-sky-500 font-semibold px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20">
            Technical Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white">
            Skills & Modern Tech Stack
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            A comprehensive overview of the tools, frameworks, and database engines I utilize to build modern software.
          </p>
        </div>

        {/* Highlight Banner: MERN & MySQL Core */}
        <div className="mb-12 p-6 rounded-2xl glass-card border border-sky-500/30 shadow-xl bg-gradient-to-r from-sky-500/5 via-indigo-500/5 to-cyan-500/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Featured Specialization
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                MERN Stack & MySQL Relational Databases
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                End-to-end full-stack capabilities: React frontends, Express/Node APIs, MongoDB document persistence, and structured MySQL schemas.
              </p>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 shrink-0">
              {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MySQL'].map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 border border-sky-500/30 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                : 'glass-card text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/10'
            }`}
          >
            All Skills
          </button>
          {SKILL_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.title}
              onClick={() => setSelectedCategory(idx)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === idx
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'glass-card text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/10'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((category) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl p-6 sm:p-8 glass-card border border-slate-200 dark:border-white/10 shadow-lg space-y-6"
              >
                <div>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {category.description}
                  </p>
                </div>

                {/* Skill Item Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {category.skills.map((skill) => {
                    const IconComp = ICON_MAP[skill.icon] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 ${
                          skill.isPrimary
                            ? 'bg-sky-500/5 dark:bg-sky-500/10 border-sky-500/30'
                            : 'bg-white/50 dark:bg-slate-800/40 border-slate-200/80 dark:border-white/5'
                        } hover:scale-[1.02] hover:shadow-md`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            skill.isPrimary 
                              ? 'bg-sky-500/20 text-sky-600 dark:text-sky-400' 
                              : 'bg-slate-200 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300'
                          }`}>
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-slate-900 dark:text-white">
                              {skill.name}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {skill.level}
                            </p>
                          </div>
                        </div>

                        {skill.isPrimary && (
                          <span className="w-2 h-2 rounded-full bg-sky-500" title="Core skill" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
