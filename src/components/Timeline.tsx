import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE } from '../data/portfolioData';
import { GraduationCap, Award, CheckCircle, Calendar, MapPin } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative bg-slate-100/50 dark:bg-slate-900/30 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-sm font-mono uppercase tracking-wider text-sky-500 font-semibold px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20">
            Education & Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white">
            Academic & Growth Roadmap
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Key academic milestones, hands-on self-directed learning paths, and technical development.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-sky-500/30 dark:border-sky-500/20 ml-4 sm:ml-32 space-y-12">
          {TIMELINE.map((item, index) => {
            const isEducation = item.type === 'education';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-6 sm:pl-8 group"
              >
                {/* Left Year Badge for Desktop */}
                <div className="hidden sm:block absolute -left-36 top-1 text-right w-28">
                  <span className="font-mono text-sm font-bold text-sky-600 dark:text-sky-400">
                    {item.year}
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    {item.period}
                  </span>
                </div>

                {/* Timeline Node Point */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-sky-500 flex items-center justify-center text-sky-500 shadow-md group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-200">
                  {isEducation ? (
                    <GraduationCap className="w-4 h-4" />
                  ) : (
                    <Award className="w-4 h-4" />
                  )}
                </div>

                {/* Mobile Year Badge */}
                <div className="sm:hidden mb-1 flex items-center gap-2 text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.year} • {item.period}</span>
                </div>

                {/* Timeline Card */}
                <div className="p-6 sm:p-7 rounded-2xl glass-card border border-slate-200 dark:border-white/10 shadow-lg hover:border-sky-500/40 transition-all duration-300 space-y-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 font-medium">
                        {item.institution}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-white/10">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                      Key Takeaways:
                    </p>
                    <ul className="space-y-1.5">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
