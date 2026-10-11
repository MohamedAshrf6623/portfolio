'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, ArrowRight, ChevronLeft, ChevronRight, Terminal, Globe } from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';
import { PROJECTS } from '@/data/projects';

export function ProjectsSection() {
  const featuredProjects = PROJECTS.filter((p) => p.isFeatured || ['nexus-engine', 'talkie', 'gitsh', 'natours'].includes(p.slug));
  const [activeIndex, setActiveIndex] = useState(0);

  const current = featuredProjects[activeIndex] || featuredProjects[0];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  return (
    <section id="projects" className="w-full">
      <h2 className="mb-7 font-display text-2xl uppercase tracking-wide text-foreground sm:text-3xl">
        Featured Projects
      </h2>

      <div>
        {/* Interactive Project Showcase Frame */}
        <div className="relative rounded-card border border-border bg-surface overflow-hidden shadow-md">
          <div className="relative min-h-[300px] sm:min-h-[380px] w-full flex flex-col justify-between p-5 sm:p-8 bg-gradient-to-br from-surface via-surface to-background">
            {/* Top Bar with Category Badge and Controls */}
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-pill border border-border bg-background/80 px-2.5 sm:px-3 py-1 font-display-alt text-[11px] sm:text-[12px] font-medium uppercase tracking-wide text-foreground backdrop-blur-sm shadow-xs truncate max-w-[200px] sm:max-w-none">
                {current.category}
              </span>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="flex size-8 sm:size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="flex size-8 sm:size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>

            {/* Visual Centerpiece Mockup */}
            <div className="my-auto text-center flex flex-col items-center justify-center py-4">
              <div className="size-14 sm:size-20 rounded-2xl border border-border bg-background/80 flex items-center justify-center shadow-inner mb-3 sm:mb-4">
                {current.slug === 'nexus-engine' ? (
                  <Globe className="size-7 sm:size-8 text-cyan-400" />
                ) : current.slug === 'talkie' ? (
                  <Globe className="size-7 sm:size-8 text-emerald-400" />
                ) : (
                  <Terminal className="size-7 sm:size-8 text-amber-400" />
                )}
              </div>
              <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-foreground">
                {current.title}
              </h3>
              <p className="font-display-alt text-xs sm:text-base text-muted tracking-wide mt-1 px-2 line-clamp-2">
                {current.subtitle}
              </p>
            </div>

            {/* Bottom Project Stats / Links */}
            <div className="flex items-center justify-between flex-wrap gap-2 pt-3 border-t border-border/50">
              <div className="flex items-center gap-2 text-xs text-muted">
                <span>{activeIndex + 1} of {featuredProjects.length}</span>
              </div>
              <div className="flex items-center gap-3">
                {current.githubUrl && (
                  <a
                    href={current.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-foreground transition-colors"
                  >
                    <GithubIcon className="size-3.5" />
                    Source
                  </a>
                )}
                {(current.liveUrl || current.demoUrl) && (
                  <a
                    href={current.liveUrl || current.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-foreground transition-colors"
                  >
                    <ExternalLink className="size-3.5" />
                    Live
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="mt-4 flex items-center justify-center gap-2" aria-hidden="true">
          {featuredProjects.map((p, index) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Jump to project ${p.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === activeIndex ? 'w-6 bg-accent' : 'w-1.5 bg-border hover:bg-muted'
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-center text-[12px] text-muted">
          Click arrows or dots to browse featured projects
        </p>

        {/* Project Details Card Below */}
        <div className="mt-6 rounded-card border border-border bg-surface p-5 sm:p-7 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl sm:text-2xl tracking-wide text-foreground">
              {current.title}
            </h3>
            <span className="font-display-alt text-xs text-muted tracking-wide">
              {current.period}
            </span>
          </div>

          <p className="mt-2 max-w-3xl text-xs sm:text-sm leading-6 text-muted">
            {current.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {current.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-pill border border-border px-2.5 sm:px-3 py-0.5 sm:py-1 font-display-alt text-[11px] sm:text-[12px] tracking-wide text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between pt-2">
            <Link
              href={`/projects/${current.slug}`}
              className="inline-flex items-center gap-1.5 font-display-alt text-xs sm:text-[14px] tracking-wide text-foreground hover:opacity-80 transition-opacity"
            >
              View details <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* See More Projects CTA Button */}
      <div className="mt-8 text-center">
        <Link
          href="/projects"
          className="inline-flex items-center justify-center gap-2 rounded-pill bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity duration-200 hover:opacity-90 active:scale-95 shadow-md"
        >
          See More Projects
        </Link>
      </div>
    </section>
  );
}
