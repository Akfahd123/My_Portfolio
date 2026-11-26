import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  GraduationCap, 
  Code, 
  Database, 
  Sparkles, 
  CheckCircle, 
  Layers, 
  Workflow, 
  Cpu 
} from 'lucide-react';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: Code,
      title: 'MERN Stack Mastery',
      description: 'Hands-on experience building reactive single page apps with Node.js and Express REST backends.'
    },
    {
      icon: Database,
      title: 'Relational & NoSQL Databases',
      description: 'Skilled in designing normalized MySQL schemas as well as flexible MongoDB document collections.'
    },
    {
      icon: Workflow,
      title: 'End-to-End Problem Solving',
      description: 'Translating real-world requirements into clean data pipelines, reliable APIs, and intuitive user experiences.'
    },
    {
      icon: Sparkles,
      title: 'Continuous Growth Mindset',
      description: 'Constantly exploring modern frameworks, clean code patterns, and web engineering best practices.'
    }
  ];

  const quickStats = [
    { label: 'Academic Standing', value: 'CS Undergrad', icon: GraduationCap },
    { label: 'Core Specialization', value: 'MERN & MySQL', icon: Database },
    { label: 'Web Applications', value: '4+ Projects', icon: Layers },
    { label: 'Dedication to Quality', value: '100%', icon: Cpu },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-sm font-mono uppercase tracking-wider text-sky-500 font-semibold px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white">
            Engineering Solutions with Passion & Precision
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Get to know my background, philosophy, and what drives my pursuit of software craftsmanship.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Avatar & Visual Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Decorative background glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-3xl blur-2xl opacity-20 transform -rotate-3" />
              
              <div className="relative rounded-3xl p-6 sm:p-8 glass-card border border-slate-200 dark:border-white/10 shadow-xl space-y-6">
                
                {/* Profile Photo Display */}
                <div className="relative mx-auto w-48 h-56 sm:w-56 sm:h-64 rounded-2xl p-1 bg-gradient-to-tr from-sky-400 via-indigo-500 to-cyan-400 shadow-xl shadow-sky-500/25 group">
                  <div className="w-full h-full rounded-2xl overflow-hidden relative bg-slate-900">
                    <img
                      src="/profile.jpg"
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Subtle gradient overlay at bottom for badge contrast */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent pointer-events-none" />
                    
                    {/* Active Status Badge */}
                    <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 text-[11px] bg-slate-900/90 text-emerald-400 border border-emerald-500/40 px-3 py-0.5 rounded-full font-mono flex items-center gap-1.5 backdrop-blur-md shadow-md whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>CS Undergrad</span>
                    </div>
                  </div>
                </div>

                {/* Identity Summary */}
                <div className="text-center space-y-1">
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {PERSONAL_INFO.role}
                  </p>
                </div>

                {/* Quick attributes */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>MERN Stack</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>MySQL Database</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>RESTful APIs</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Modern Tailwind</span>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Prose & Strength Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Bio Prose */}
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                Turning Ideas Into Practical Digital Solutions
              </h3>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {PERSONAL_INFO.shortBio}
              </p>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                As a Computer Science undergraduate, I blend core theoretical foundations in algorithms, data structures, and relational systems with the velocity of modern web engineering. Whether it's architecting a normalized MySQL database, assembling a clean Express backend, or polishing a React user interface with fluid micro-interactions, I focus on performance, clarity, and maintainability.
              </p>
            </div>

            {/* Strength Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl glass-card border border-slate-200 dark:border-white/10 hover:border-sky-500/40 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-display font-semibold text-slate-900 dark:text-white text-base mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {quickStats.map((stat, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 text-center"
                >
                  <p className="text-base sm:text-lg font-display font-bold text-sky-600 dark:text-sky-400">
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
