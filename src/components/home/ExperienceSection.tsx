'use client';

import React from 'react';
import { ExternalLink, MapPin, Building } from 'lucide-react';
import { EXPERIENCES } from '@/data/profile';
import { Reveal } from '@/components/common/Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full overflow-hidden">
      <Reveal direction="up" delay={0}>
        <h2 className="mb-7 font-display text-2xl uppercase tracking-wide text-foreground sm:text-3xl">
          Experience
        </h2>
      </Reveal>

      <ol className="relative border-l-2 border-border/60 ms-2 sm:ms-3">
        {EXPERIENCES.map((exp, index) => (
          <Reveal key={`${exp.organization}-${index}`} direction="up" delay={index * 150 + 100}>
            <li className="relative flex gap-4 pb-8 last:pb-0 ps-6">
              {/* Timeline Dot */}
              <div className="absolute -start-[8px] top-6">
                <span
                  aria-hidden="true"
                  className={`flex size-3.5 rounded-full ring-[5px] ring-background ${
                    exp.isActive ? 'bg-success' : 'bg-muted/70'
                  }`}
                />
                {exp.isActive && (
                  <span
                    className="absolute inset-0 rounded-full bg-success animate-ping opacity-40"
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Experience Card */}
              <article className="premium-card flex-1 p-5 sm:p-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl tracking-wide text-foreground">
                    {exp.role}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-pill border border-border px-3 py-1 font-display-alt text-[12px] tracking-wide text-muted">
                    {exp.isActive && <span className="size-1.5 rounded-full bg-success" />}
                    {exp.period}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  {exp.organizationUrl ? (
                    <a
                      href={exp.organizationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      <Building className="size-3.5 text-muted" />
                      <span>{exp.organization}</span>
                      <ExternalLink className="size-3 text-muted transition-colors group-hover/link:text-foreground" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <Building className="size-3.5 text-muted" />
                      {exp.organization}
                    </span>
                  )}

                  {exp.location && (
                    <span className="inline-flex items-center gap-1.5 text-muted">
                      <MapPin className="size-3.5" />
                      {exp.location}
                    </span>
                  )}

                  {exp.type && (
                    <span className="inline-flex items-center rounded-pill border border-border px-2.5 py-0.5 font-display-alt text-[11px] uppercase tracking-wide text-muted">
                      {exp.type}
                    </span>
                  )}
                </div>

                {exp.description && (
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {exp.description}
                  </p>
                )}

                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="mt-3.5 list-none space-y-2.5 ps-0 text-sm leading-relaxed text-muted">
                    {exp.bullets.map((bullet, bIndex) => (
                      <li key={bIndex} className="flex gap-2.5 items-start">
                        <span className="mt-1.5 size-1.5 rounded-full bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
