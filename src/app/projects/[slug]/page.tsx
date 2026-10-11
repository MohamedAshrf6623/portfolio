import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { PROJECTS } from '@/data/projects';
import { PERSONAL_INFO } from '@/data/profile';
import { Badge } from '@/components/common/Badge';
import { ScreenshotMockup } from '@/components/projects/ScreenshotMockup';
import { SearchEngineVisualizer } from '@/components/projects/SearchEngineVisualizer';
import { WebSocketInspector } from '@/components/projects/WebSocketInspector';
import { InteractiveShell } from '@/components/projects/InteractiveShell';
import {
  ArrowLeft,
  ExternalLink,
  Layers,
  Terminal,
  Database,
  Cpu,
  Calendar,
  CheckCircle2,
  Lock,
  Server,
  FileCode,
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found | Mohamed Ashraf',
    };
  }

  return {
    title: `${project.title} | ${PERSONAL_INFO.name}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — ${project.subtitle || 'Software Project'}`,
      description: project.shortDescription,
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-28 pb-20 tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <Link href="/#projects" className="hover:text-cyan-400 flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-500">{project.category}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-white font-medium">{project.title}</span>
        </div>

        {/* Project Header Banner */}
        <div className="p-6 sm:p-10 rounded-2xl bg-gradient-to-b from-zinc-900/90 to-zinc-950/90 border border-zinc-800 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan">{project.category}</Badge>
              {project.period && (
                <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 px-2.5 py-1 rounded bg-zinc-800/80 border border-zinc-700/60">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{project.period}</span>
                </span>
              )}
            </div>

            {/* Project Links / Placeholders */}
            <div className="flex items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium border border-zinc-700 hover:bg-zinc-800 text-zinc-200 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-zinc-800 bg-zinc-950/60 text-zinc-500"
                  title="Source code available upon technical interview request"
                >
                  <GithubIcon className="w-4 h-4 text-zinc-600" />
                  <span>Repository (On Request)</span>
                </span>
              )}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium bg-cyan-500 text-black hover:bg-cyan-400 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="text-base sm:text-xl font-mono text-cyan-400">
                {project.subtitle}
              </p>
            )}
          </div>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-4xl">
            {project.overview}
          </p>

          {/* Technology Badges */}
          <div>
            <span className="text-xs font-mono text-zinc-500 block mb-2">
              Technology Stack:
            </span>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Project Custom Interactive Visualizer Showcase */}
        {project.slug === 'nexus-engine' && (
          <section className="space-y-4">
            <SearchEngineVisualizer />
          </section>
        )}

        {project.slug === 'talkie' && (
          <section className="space-y-4">
            <WebSocketInspector />
          </section>
        )}

        {project.slug === 'gitsh' && (
          <section className="space-y-4">
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-purple-400" />
                  <h3 className="text-lg font-bold text-white">
                    Gitsh Interactive Terminal Demo
                  </h3>
                </div>
                <span className="text-xs font-mono text-zinc-500">
                  Runs supported commands in simulated .gitsh environment
                </span>
              </div>
              <InteractiveShell mode="gitsh" />
            </div>
          </section>
        )}

        {project.slug === 'linux-shell' && (
          <section className="space-y-4">
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-blue-400" />
                  <h3 className="text-lg font-bold text-white">
                    Custom C Shell (POSIX System Calls) Simulation
                  </h3>
                </div>
                <span className="text-xs font-mono text-zinc-500">
                  fork(), execvp(), pipes (|), and dup2() I/O redirection
                </span>
              </div>
              <InteractiveShell mode="linux-shell" />
            </div>
          </section>
        )}

        {/* Visual Screenshot / Schematic Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Interface & System Previews
            </h2>
            <span className="text-xs font-mono text-zinc-500">
              High-Fidelity Architectural Schematic
            </span>
          </div>

          <ScreenshotMockup
            slug={project.slug}
            title={project.title}
            caption={project.screenshotCaption}
          />
        </section>

        {/* Core Architecture & Systems Engineering */}
        <section className="p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
          <div className="flex items-center gap-2 text-cyan-400">
            <Server className="w-5 h-5" />
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Architecture & System Design
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {project.architectureSummary}
          </p>
        </section>

        {/* Implemented Features Breakdown */}
        <section className="p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Key Features & Core Workflows
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-zinc-950/60 border border-zinc-800/80 flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
              >
                <span className="text-cyan-400 font-mono font-bold mt-0.5">›</span>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Deep Dive Modules */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Technical Implementation Details
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {project.technicalDeepDives.map((deep, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
                    {deep.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                    {deep.description}
                  </p>

                  {deep.points && deep.points.length > 0 && (
                    <ul className="space-y-2 border-t border-zinc-800/80 pt-3 text-xs text-zinc-300">
                      {deep.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-cyan-400 font-mono mt-0.5">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Navigation CTA */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Featured Projects</span>
          </Link>

          <Link
            href="/#contact"
            className="px-5 py-2.5 rounded-lg text-xs font-mono font-semibold bg-cyan-500 hover:bg-cyan-400 text-black transition-colors"
          >
            Inquire About This Implementation →
          </Link>
        </div>
      </div>
    </main>
  );
}
