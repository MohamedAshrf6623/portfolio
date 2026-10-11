'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PROJECTS } from '@/data/projects';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Badge } from '@/components/common/Badge';
import { ArrowUpRight, ExternalLink, Terminal, Layers, Cpu, Search, Sparkles } from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';
import { ScreenshotMockup } from '@/components/projects/ScreenshotMockup';
import { Reveal } from '@/components/common/Reveal';

export function ProjectsSection() {
  const [filter, setFilter] = useState<'All' | 'Full-Stack' | 'Systems & Low-Level' | 'Backend & Algorithms'>('All');

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'All') return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="py-20 border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            badge="Engineering Portfolio"
            title="Featured Projects"
            subtitle="Architectural implementations spanning full-stack real-time platforms, search systems, low-level UNIX programming, and custom developer tooling."
            className="mb-0"
          />

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-zinc-900 border border-zinc-800 self-start md:self-end">
            {(['All', 'Backend & Algorithms', 'Systems & Low-Level', 'Full-Stack'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/40 shadow-sm'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="space-y-12">
          {filteredProjects.map((project, index) => {
            const isTopTier = project.slug === 'nexus-engine' || project.slug === 'talkie';

            return (
              <Reveal
                key={project.slug}
                direction="up"
                delay={index * 100}
                className="w-full"
              >
                <div
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden card-hover ${
                    isTopTier
                      ? 'border-zinc-700/80 bg-gradient-to-b from-zinc-900/90 to-zinc-950/90 shadow-2xl p-6 sm:p-8'
                      : 'border-zinc-800/80 bg-zinc-900/50 hover:bg-zinc-900/80 hover:border-zinc-700 p-6'
                  }`}
                >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column: Information */}
                  <div className={`space-y-4 ${isTopTier ? 'lg:col-span-5' : 'lg:col-span-6'}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="cyan">{project.category}</Badge>
                      {project.period && (
                        <span className="text-[11px] font-mono text-zinc-500">
                          {project.period}
                        </span>
                      )}
                      {isTopTier && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-400 bg-amber-950/50 border border-amber-800/50 px-2 py-0.5 rounded">
                          <Sparkles className="w-3 h-3" />
                          <span>Core Showcase</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 tracking-tight">
                        <Link href={`/projects/${project.slug}`} className="hover:underline">
                          {project.title}
                        </Link>
                      </h3>
                      {project.subtitle && (
                        <p className="text-xs sm:text-sm font-mono text-cyan-400/90 mt-0.5">
                          {project.subtitle}
                        </p>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                      {project.shortDescription}
                    </p>

                    {/* Key Technical Highlights */}
                    <div className="pt-1">
                      <span className="text-xs font-mono text-zinc-500 block mb-1.5">
                        Technical Highlights:
                      </span>
                      <ul className="space-y-1 text-xs text-zinc-300">
                        {project.features.slice(0, 3).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-cyan-400 font-mono mt-0.5">›</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="pt-2">
                      <span className="text-xs font-mono text-zinc-500 block mb-1.5">
                        Technologies:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800/90 text-zinc-300 border border-zinc-700/60"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Buttons & Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono font-semibold bg-cyan-500 hover:bg-cyan-400 text-black transition-colors"
                      >
                        <span>View Project Breakdown</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono border border-zinc-700 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code Repository</span>
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono border border-zinc-800/80 bg-zinc-950/40 text-zinc-500 cursor-not-allowed"
                          title="Repository link will be linked upon public release"
                        >
                          <GithubIcon className="w-3.5 h-3.5 text-zinc-600" />
                          <span>Repository (On Request)</span>
                        </span>
                      )}

                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono border border-zinc-700 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {/* Right Column: Relevant Visual / Technical Mockup */}
                  <div className={`${isTopTier ? 'lg:col-span-7' : 'lg:col-span-6'}`}>
                    <ScreenshotMockup
                      slug={project.slug}
                      title={project.title}
                      caption={project.screenshotCaption}
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
        </div>
      </div>
    </section>
  );
}
