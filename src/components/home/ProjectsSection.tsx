'use client';

import React, { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ExternalLink, ArrowRight, ChevronLeft, ChevronRight, Terminal, Globe, Layers } from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';
import { PROJECTS } from '@/data/projects';
import { Reveal } from '@/components/common/Reveal';

export function ProjectsSection() {
  const featuredProjects = PROJECTS.filter(
    (p) => p.isFeatured || ['nexus-engine', 'talkie', 'gitsh', 'natours'].includes(p.slug)
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // References for tracking swipe coordinates
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isHorizontalSwipeRef = useRef<boolean | null>(null);

  const current = featuredProjects[activeIndex] || featuredProjects[0];

  const handleNext = useCallback(() => {
    setSlideDirection('left');
    setActiveIndex((prev) => (prev + 1) % featuredProjects.length);
  }, [featuredProjects.length]);

  const handlePrev = useCallback(() => {
    setSlideDirection('right');
    setActiveIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  }, [featuredProjects.length]);

  // Touch event handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    isHorizontalSwipeRef.current = null;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.touches[0];
    const diffX = touch.clientX - touchStartRef.current.x;
    const diffY = touch.clientY - touchStartRef.current.y;

    // Detect direction on initial movement
    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(diffX) > 8 || Math.abs(diffY) > 8) {
        isHorizontalSwipeRef.current = Math.abs(diffX) > Math.abs(diffY);
      }
    }

    if (isHorizontalSwipeRef.current) {
      // Restrict drag offset with resistance
      setDragOffset(diffX * 0.7);
    }
  };

  const handleTouchEnd = () => {
    if (!touchStartRef.current) return;
    setIsDragging(false);

    const threshold = 40; // minimum swipe distance in pixels
    if (dragOffset < -threshold) {
      handleNext();
    } else if (dragOffset > threshold) {
      handlePrev();
    }

    setDragOffset(0);
    touchStartRef.current = null;
    isHorizontalSwipeRef.current = null;
  };

  // Mouse drag handlers for desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    touchStartRef.current = { x: e.clientX, y: e.clientY };
    isHorizontalSwipeRef.current = true;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !touchStartRef.current) return;
    const diffX = e.clientX - touchStartRef.current.x;
    setDragOffset(diffX * 0.6);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const threshold = 45;
    if (dragOffset < -threshold) {
      handleNext();
    } else if (dragOffset > threshold) {
      handlePrev();
    }

    setDragOffset(0);
    touchStartRef.current = null;
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      setDragOffset(0);
      touchStartRef.current = null;
    }
  };

  const renderIcon = (slug: string) => {
    if (slug === 'nexus-engine') return <Globe className="size-7 sm:size-8 text-cyan-400" />;
    if (slug === 'talkie') return <Globe className="size-7 sm:size-8 text-emerald-400" />;
    if (slug === 'natours') return <Layers className="size-7 sm:size-8 text-rose-400" />;
    return <Terminal className="size-7 sm:size-8 text-amber-400" />;
  };

  return (
    <section id="projects" className="w-full overflow-hidden">
      <Reveal direction="up" delay={0}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl uppercase tracking-wide text-foreground sm:text-3xl">
            Featured Projects
          </h2>

          {/* Counter Badge */}
          <span className="font-display-alt text-xs text-muted">
            <strong className="text-foreground gradient-text">{String(activeIndex + 1).padStart(2, '0')}</strong> /{' '}
            {String(featuredProjects.length).padStart(2, '0')}
          </span>
        </div>
      </Reveal>

      <Reveal direction="up" delay={150}>
        <div>
          {/* Interactive Touch-Swipe Project Showcase Frame */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            className="relative rounded-card border border-border bg-surface overflow-hidden shadow-lg select-none cursor-grab active:cursor-grabbing touch-pan-y transition-all duration-300 hover:shadow-xl group/showcase"
            style={{
              transform: dragOffset !== 0 ? `translateX(${dragOffset}px)` : 'none',
              transition: isDragging ? 'none' : 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="relative min-h-[290px] sm:min-h-[380px] w-full flex flex-col justify-between p-4 sm:p-7 md:p-8 bg-gradient-to-br from-surface via-surface to-background">
              {/* Top Bar with Category Badge and Navigation Controls */}
              <div className="flex items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-pill border border-border bg-background/80 px-3 py-1 font-display-alt text-[11px] sm:text-[12px] font-medium uppercase tracking-wide text-foreground backdrop-blur-sm shadow-xs truncate max-w-[200px]">
                  {current.category}
                </span>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    aria-label="Previous project"
                    className="flex size-9 sm:size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-300 hover:bg-accent hover:text-accent-foreground active:scale-90 cursor-pointer shadow-xs"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    aria-label="Next project"
                    className="flex size-9 sm:size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-300 hover:bg-accent hover:text-accent-foreground active:scale-90 cursor-pointer shadow-xs"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Clickable Visual Centerpiece */}
              <Link
                href={`/projects/${current.slug}`}
                className="my-auto text-center flex flex-col items-center justify-center py-4 px-2 group cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="relative size-16 sm:size-20 rounded-2xl border border-border bg-background/90 flex items-center justify-center shadow-inner mb-3.5 sm:mb-4 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg">
                  {renderIcon(current.slug)}
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-sm" />
                </div>

                <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-foreground transition-colors group-hover:text-foreground/90">
                  {current.title}
                </h3>

                <p className="font-display-alt text-xs sm:text-base text-muted tracking-wide mt-1.5 max-w-lg line-clamp-2">
                  {current.subtitle}
                </p>

                <span className="mt-3 inline-flex items-center gap-1 text-xs font-display-alt text-muted group-hover:text-foreground transition-colors">
                  <span>View architectural deep-dive</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-2" />
                </span>
              </Link>

              {/* Bottom Project Stats & Direct Repository / Demo Links */}
              <div className="flex items-center justify-between flex-wrap gap-2 pt-3 border-t border-border/50 text-xs">
                <span className="font-display-alt text-muted text-[11px] sm:text-xs">
                  Project {activeIndex + 1} of {featuredProjects.length}
                </span>

                <div className="flex items-center gap-3">
                  {current.githubUrl && (
                    <a
                      href={current.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors p-1"
                    >
                      <GithubIcon className="size-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                  {(current.liveUrl || current.demoUrl) && (
                    <a
                      href={current.liveUrl || current.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors p-1"
                    >
                      <ExternalLink className="size-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Pagination Dots & Swipe Hint */}
          <div className="mt-4 flex flex-col items-center gap-1.5" aria-hidden="true">
            <div className="flex items-center justify-center gap-2">
              {featuredProjects.map((p, index) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => {
                    setSlideDirection(index > activeIndex ? 'left' : 'right');
                    setActiveIndex(index);
                  }}
                  aria-label={`Jump to project ${p.title}`}
                  className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                    index === activeIndex ? 'w-7 bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)]' : 'w-2 bg-border hover:bg-muted'
                  }`}
                />
              ))}
            </div>
            <p className="text-center text-[12px] text-muted tracking-wide">
              Drag or swipe to browse projects
            </p>
          </div>

          {/* Project Details Card Below */}
          <div className="mt-6 premium-card p-5 sm:p-7 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/projects/${current.slug}`}
                className="font-display text-xl sm:text-2xl tracking-wide text-foreground hover:opacity-85 transition-opacity"
              >
                {current.title}
              </Link>
              <span className="font-display-alt text-xs text-muted tracking-wide">
                {current.period}
              </span>
            </div>

            <p className="mt-2.5 max-w-3xl text-xs sm:text-sm leading-6 text-muted">
              {current.shortDescription}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {current.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-pill border border-border px-2.5 sm:px-3 py-1 font-display-alt text-[11px] sm:text-[12px] tracking-wide text-muted transition-colors hover:text-foreground hover:border-foreground/30"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between pt-2 border-t border-border/50">
              <Link
                href={`/projects/${current.slug}`}
                className="group inline-flex items-center gap-1.5 font-display-alt text-xs sm:text-[14px] tracking-wide text-foreground hover:opacity-80 transition-all font-medium"
              >
                View details &amp; architecture <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* See More Projects CTA Button */}
      <Reveal direction="up" delay={300}>
        <div className="mt-8 text-center">
          <Link
            href="/projects"
            className="glow-btn inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3 text-sm font-semibold shadow-md"
          >
            See More Projects
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
