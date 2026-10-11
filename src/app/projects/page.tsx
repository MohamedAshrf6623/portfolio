'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PROJECTS } from '@/data/projects';
import { ArrowRight, ExternalLink, Terminal, Globe } from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

const CATEGORIES = ['All', 'Backend & Systems', 'Full-Stack', 'Search & Algorithms'];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = PROJECTS.filter((p) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Backend & Systems') return p.category.includes('Backend') || p.category.includes('Systems');
    if (selectedCategory === 'Full-Stack') return p.category.includes('Full-Stack');
    if (selectedCategory === 'Search & Algorithms') return p.category.includes('Algorithms') || p.tags.includes('Algorithms');
    return true;
  });

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 pt-20 sm:pt-24 md:pt-28 pb-28 sm:pb-20">
      <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-tight text-foreground uppercase">
        Projects
      </h1>
      <p className="mt-2 sm:mt-3 max-w-xl text-xs sm:text-base leading-6 text-muted">
        Real software products, search engines, low-level UNIX systems, and backend platforms I engineered. Click any card for architectural deep-dives.
      </p>

      {/* Category Filter Pills */}
      <div className="mt-6 sm:mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-pill border px-3 sm:px-4 py-1.5 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border bg-surface text-muted hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <div
            key={project.slug}
            className="group block w-full rounded-card border border-border bg-surface text-left overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl"
          >
            {/* Visual Header */}
            <Link
              href={`/projects/${project.slug}`}
              className="relative aspect-[16/10] w-full bg-gradient-to-br from-surface to-background border-b border-border/60 flex items-center justify-center p-6 cursor-pointer block"
            >
              <div className="size-14 rounded-2xl border border-border bg-surface flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110">
                {project.slug === 'nexus-engine' ? (
                  <Globe className="size-7 text-cyan-400" />
                ) : project.slug === 'talkie' ? (
                  <Globe className="size-7 text-emerald-400" />
                ) : (
                  <Terminal className="size-7 text-amber-400" />
                )}
              </div>

              <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2 pointer-events-none">
                <span className="inline-flex items-center rounded-pill border border-border/80 bg-background/90 px-2.5 py-1 font-display-alt text-[11px] font-medium uppercase tracking-wide text-foreground backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="font-display-alt text-[11px] text-muted">
                  {project.period}
                </span>
              </div>
            </Link>

            {/* Content Details */}
            <div className="flex flex-col gap-2 p-5 sm:p-6">
              <Link href={`/projects/${project.slug}`} className="hover:opacity-85 transition-opacity">
                <h3 className="font-display text-xl tracking-wide text-foreground">
                  {project.title}
                </h3>
              </Link>
              <p className="line-clamp-3 text-xs sm:text-sm leading-6 text-muted">
                {project.shortDescription}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-pill border border-border px-2.5 py-0.5 font-display-alt text-[11px] tracking-wide text-muted"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="rounded-pill border border-border px-2 py-0.5 font-display-alt text-[11px] tracking-wide text-muted">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-display-alt text-[13px] tracking-wide text-foreground group-hover:opacity-80 inline-flex items-center gap-1"
                >
                  View details <ArrowRight className="size-3.5" />
                </Link>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted hover:text-foreground transition-colors p-1"
                      aria-label="GitHub source"
                    >
                      <GithubIcon className="size-4" />
                    </a>
                  )}
                  {(project.liveUrl || project.demoUrl) && (
                    <a
                      href={project.liveUrl || project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted hover:text-foreground transition-colors p-1"
                      aria-label="Live link"
                    >
                      <ExternalLink className="size-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
