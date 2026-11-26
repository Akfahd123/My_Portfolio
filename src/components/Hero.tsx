import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Terminal, CheckCircle2, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Hero: React.FC = () => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-grid-pattern">
      {/* Background ambient glowing spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 sm:w-[550px] h-96 sm:h-[550px] bg-gradient-to-tr from-sky-500/15 to-indigo-500/15 dark:from-sky-500/20 dark:to-indigo-500/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-emerald-500/10 dark:bg-emerald-500/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card border border-sky-500/30 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm">
              <img
                src="/profile.jpg"
                alt={PERSONAL_INFO.name}
                className="w-6 h-6 rounded-full object-cover object-top ring-2 ring-sky-400"
              />
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse -ml-1" />
              <span>Available for opportunities</span>
              <span className="text-slate-400 dark:text-slate-600">•</span>
              <span className="text-sky-600 dark:text-sky-400 font-semibold">MERN & MySQL</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 font-semibold">
                Hi there, I'm
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                {PERSONAL_INFO.name}
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-slate-600 dark:text-slate-300">
                <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-cyan-400 bg-clip-text text-transparent font-semibold">
                  Computer Science Undergraduate
                </span>
                <span className="block text-base sm:text-lg text-slate-500 dark:text-slate-400 mt-1">
                  Aspiring Full-Stack Software Developer
                </span>
              </h2>
            </div>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {PERSONAL_INFO.tagline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/35 active:scale-95 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-800 dark:text-slate-200 glass-card hover:bg-slate-200/80 dark:hover:bg-white/10 active:scale-95 transition-all duration-200 border border-slate-300 dark:border-white/15"
              >
                <Mail className="w-4 h-4 text-sky-500" />
                <span>Contact Me</span>
              </a>

              {/* Copy Email Pill Button */}
              <button
                onClick={handleCopyEmail}
                title="Copy email to clipboard"
                className="inline-flex items-center gap-2 px-3.5 py-3 rounded-xl text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 hover:bg-slate-200/60 dark:hover:bg-white/5 border border-dashed border-slate-300 dark:border-white/15 transition-all"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-emerald-500 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Social Badges */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 border-t border-slate-200/80 dark:border-white/10">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Connect:
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-1.5 text-sm text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Developer Profile Terminal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500" />
              
              {/* Terminal Card */}
              <div className="relative rounded-2xl overflow-hidden glass-card shadow-2xl border border-slate-200 dark:border-white/10 font-mono text-xs sm:text-sm">
                {/* Window Topbar */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-100/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>aakif-profile.ts</span>
                  </div>
                  <div className="w-12 text-right">
                    <span className="text-[10px] text-emerald-500 font-semibold uppercase">Active</span>
                  </div>
                </div>

                {/* Code Content */}
                <div className="p-5 space-y-2 text-slate-800 dark:text-slate-200 bg-white/40 dark:bg-[#0b1120]/80 overflow-x-auto">
                  <p>
                    <span className="text-indigo-600 dark:text-indigo-400">const</span>{' '}
                    <span className="text-sky-600 dark:text-sky-400">developer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-500 dark:text-slate-400">name:</span>{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">'{PERSONAL_INFO.name}'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-500 dark:text-slate-400">role:</span>{' '}
                    <span className="text-amber-600 dark:text-amber-300">'CS Undergraduate'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-500 dark:text-slate-400">focus:</span>{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">'Full-Stack Web Engineering'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-500 dark:text-slate-400">coreStack:</span> [
                  </p>
                  <p className="pl-8 text-sky-600 dark:text-sky-400">
                    'MongoDB', 'Express.js', 'React', 'Node.js', 'MySQL'
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-slate-500 dark:text-slate-400">passionateAbout:</span> [
                  </p>
                  <p className="pl-8 text-amber-600 dark:text-amber-300">
                    'Clean Architecture', 'User Experience', 'Building Solutions'
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-slate-500 dark:text-slate-400">openToWork:</span>{' '}
                    <span className="text-purple-600 dark:text-purple-400">true</span>
                  </p>
                  <p>&#125;;</p>

                  <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                    <span>// Ready to turn ideas into code</span>
                    <span className="text-sky-500 font-semibold">npm start</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
