'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Server,
  Terminal,
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';
import { ScreenshotMockup } from '@/components/projects/ScreenshotMockup';
import { SearchEngineVisualizer } from '@/components/projects/SearchEngineVisualizer';
import { WebSocketInspector } from '@/components/projects/WebSocketInspector';
import { InteractiveShell } from '@/components/projects/InteractiveShell';
import { Reveal } from '@/components/common/Reveal';
import type { Project } from '@/types';

interface Props {
  project: Project;
}

export function ProjectDetailContent({ project }: Props) {
  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 pt-20 sm:pt-24 md:pt-28 pb-28 sm:pb-20 space-y-8 sm:space-y-10">
      {/* Navigation Breadcrumb */}
      <Reveal direction="up" delay={0}>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-display-alt tracking-wide text-muted">
          <Link href="/projects" className="hover:text-foreground flex items-center gap-1 transition-colors">
            <ArrowLeft className="size-3.5" />
            <span>Projects</span>
          </Link>
          <span>/</span>
          <span>{project.category}</span>
          <span>/</span>
          <span className="text-foreground font-semibold truncate max-w-[180px] sm:max-w-none">{project.title}</span>
        </div>
      </Reveal>

      {/* Project Header Banner */}
      <Reveal direction="up" delay={100}>
        <div className="premium-card p-5 sm:p-8 md:p-10 shadow-sm space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-pill border border-border bg-background px-3 py-1 font-display-alt text-[12px] font-medium uppercase tracking-wide text-foreground">
                {project.category}
              </span>
              {project.period && (
                <span className="inline-flex items-center gap-1.5 rounded-pill border border-border bg-background px-3 py-1 font-display-alt text-[12px] tracking-wide text-muted">
                  <Calendar className="size-3.5 text-muted" />
                  <span>{project.period}</span>
                </span>
              )}
            </div>

            {/* Project Links */}
            <div className="flex flex-wrap items-center gap-2">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface px-3.5 sm:px-4 py-2 text-xs font-display-alt font-medium text-foreground transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-md"
                >
                  <GithubIcon className="size-3.5" />
                  <span>GitHub Source</span>
                </a>
              ) : null}

              {(project.liveUrl || project.demoUrl) ? (
                <a
                  href={project.liveUrl || project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-btn inline-flex items-center gap-2 rounded-pill px-3.5 sm:px-4 py-2 text-xs font-display-alt font-medium"
                >
                  <ExternalLink className="size-3.5" />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-foreground">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="font-display-alt text-sm sm:text-lg md:text-xl text-muted tracking-wide">
                {project.subtitle}
              </p>
            )}
          </div>

          <p className="text-muted text-sm sm:text-base leading-relaxed max-w-4xl">
            {project.overview}
          </p>

          {/* Technology Badges */}
          <div>
            <span className="font-display-alt text-xs text-muted block mb-2 uppercase tracking-wide">
              Technologies &amp; Architecture:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-pill border border-border bg-background px-3 py-1 font-display-alt text-[12px] tracking-wide text-foreground transition-colors hover:border-foreground/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Interactive Visualizer Demos */}
      {project.slug === 'nexus-engine' && (
        <Reveal direction="up" delay={200}>
          <section className="space-y-4">
            <SearchEngineVisualizer />
          </section>
        </Reveal>
      )}

      {project.slug === 'talkie' && (
        <Reveal direction="up" delay={200}>
          <section className="space-y-4">
            <WebSocketInspector />
          </section>
        </Reveal>
      )}

      {project.slug === 'gitsh' && (
        <Reveal direction="up" delay={200}>
          <section className="space-y-4">
            <div className="premium-card p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal className="size-5 text-purple-400" />
                  <h3 className="font-display text-lg sm:text-xl uppercase tracking-wide text-foreground">
                    Gitsh Interactive Terminal Demo
                  </h3>
                </div>
                <span className="font-display-alt text-xs text-muted">
                  Simulated .gitsh environment
                </span>
              </div>
              <InteractiveShell mode="gitsh" />
            </div>
          </section>
        </Reveal>
      )}

      {project.slug === 'linux-shell' && (
        <Reveal direction="up" delay={200}>
          <section className="space-y-4">
            <div className="premium-card p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal className="size-5 text-blue-400" />
                  <h3 className="font-display text-lg sm:text-xl uppercase tracking-wide text-foreground">
                    Custom C Shell (POSIX System Calls) Simulation
                  </h3>
                </div>
                <span className="font-display-alt text-xs text-muted">
                  fork(), execvp(), pipes (|), and dup2()
                </span>
              </div>
              <InteractiveShell mode="linux-shell" />
            </div>
          </section>
        </Reveal>
      )}

      {/* Interface Previews */}
      <Reveal direction="up" delay={250}>
        <section className="space-y-4">
          <h2 className="font-display text-2xl uppercase tracking-wide text-foreground sm:text-3xl">
            System Schematic &amp; Previews
          </h2>
          <ScreenshotMockup
            slug={project.slug}
            title={project.title}
            caption={project.screenshotCaption}
          />
        </section>
      </Reveal>

      {/* Architecture Section */}
      <Reveal direction="up" delay={300}>
        <section className="premium-card p-5 sm:p-8 space-y-3 shadow-xs">
          <div className="flex items-center gap-2">
            <Server className="size-5 text-muted" />
            <h2 className="font-display text-xl uppercase tracking-wide text-foreground sm:text-2xl">
              Architecture &amp; System Design
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {project.architectureSummary}
          </p>
        </section>
      </Reveal>

      {/* Features List */}
      <Reveal direction="up" delay={350}>
        <section className="premium-card p-5 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="size-5 text-success" />
            <h2 className="font-display text-xl uppercase tracking-wide text-foreground sm:text-2xl">
              Key Features &amp; Implementation Points
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-background border border-border flex items-start gap-2.5 text-xs sm:text-sm text-foreground leading-relaxed transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                <span className="mt-1 size-1.5 rounded-full bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Deep Dives */}
      <section className="space-y-6">
        <Reveal direction="up" delay={400}>
          <h2 className="font-display text-2xl uppercase tracking-wide text-foreground sm:text-3xl">
            Technical Deep Dives
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {project.technicalDeepDives.map((deep, idx) => (
            <Reveal key={idx} direction="up" delay={idx * 100 + 450}>
              <div className="premium-card p-5 sm:p-6 shadow-xs flex flex-col justify-between h-full">
                <div>
                  <h3 className="font-display text-lg sm:text-xl uppercase tracking-wide text-foreground mb-2">
                    {deep.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed mb-4">
                    {deep.description}
                  </p>

                  {deep.points && deep.points.length > 0 && (
                    <ul className="space-y-2 border-t border-border pt-3 text-xs text-muted">
                      {deep.points.map((pt, i) => (
                        <li key={i} className="flex gap-2 items-start">
                          <span className="mt-1 size-1.5 rounded-full bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <Reveal direction="up" delay={500}>
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <Link
            href="/projects"
            className="group inline-flex items-center justify-center sm:justify-start gap-2 font-display-alt text-sm text-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Return to All Projects</span>
          </Link>

          <Link
            href="/contact"
            className="glow-btn inline-flex items-center justify-center gap-2 rounded-pill px-6 py-2.5 text-xs font-semibold shadow-sm"
          >
            Inquire About This Implementation →
          </Link>
        </div>
      </Reveal>
    </main>
  );
}
