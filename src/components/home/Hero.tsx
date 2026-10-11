'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Terminal, Layers, Database, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/Icons';
import { PERSONAL_INFO, EDUCATION_DATA } from '@/data/profile';
import { TerminalWidget } from './TerminalWidget';
import { CopyEmailButton } from '@/components/common/CopyEmailButton';

export function Hero() {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden tech-grid">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Introduction & Primary CTAs */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            {/* Status indicator pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-300 w-fit backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-zinc-400">Available for Opportunities</span>
              <span className="text-zinc-600">/</span>
              <span className="text-cyan-400 font-semibold">{PERSONAL_INFO.location}</span>
            </div>

            {/* Name & Title */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans leading-[1.1]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
                {PERSONAL_INFO.title}
              </p>
            </div>

            {/* Summary */}
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Computer Engineering graduate candidate from{' '}
              <span className="text-white font-medium">{EDUCATION_DATA.institution}</span> (GPA{' '}
              <span className="text-emerald-400 font-semibold font-mono">{EDUCATION_DATA.gpa}</span>,{' '}
              <span className="text-white font-medium">Rank {EDUCATION_DATA.rank}</span>). Focused on building scalable backend architectures, real-time distributed platforms, search retrieval systems, and low-level UNIX software.
            </p>

            {/* Core Capability Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-300">
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                <span>Backend APIs & Architecture</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-300">
                <Layers className="w-3.5 h-3.5 text-emerald-400" />
                <span>Full-Stack & WebSockets</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-300">
                <Cpu className="w-3.5 h-3.5 text-amber-400" />
                <span>UNIX Systems & C</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-300">
                <Terminal className="w-3.5 h-3.5 text-purple-400" />
                <span>Search & Algorithms</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                href="/#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-black transition-all shadow-md shadow-cyan-950/40"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-100 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </Link>
              <CopyEmailButton variant="button" />
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-2 text-xs font-mono text-zinc-400">
              <span className="text-zinc-500">Profiles:</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-700">|</span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-zinc-700">|</span>
              <span className="text-zinc-400">English (Intermediate)</span>
            </div>
          </div>

          {/* Right Column: Technical Visual Element (Interactive Terminal Console) */}
          <div className="lg:col-span-5 w-full">
            <TerminalWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
