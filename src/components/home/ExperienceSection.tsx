'use client';

import React from 'react';
import { ExternalLink, MapPin, Building } from 'lucide-react';
import { TECHNICAL_ACTIVITIES, TRAINING_EXPERIENCE } from '@/data/profile';

interface ExperienceItem {
  role: string;
  organization: string;
  organizationUrl?: string;
  location: string;
  type: string;
  period: string;
  isActive?: boolean;
  description: string;
  bullets: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Competitive Programmer & Algorithmic Specialist',
    organization: 'ICPC Suez Canal Community',
    organizationUrl: 'https://icpc.global/',
    location: 'Ismailia, Egypt',
    type: 'Community',
    period: '2023 — Present',
    isActive: true,
    description: 'Active competitor solving complex algorithmic challenges, data structure optimization, and competitive programming problems.',
    bullets: [
      'Top 5th class rank in Computer Engineering cohort at Suez Canal University',
      'Advanced implementation of Dynamic Programming, Graph Theory, and Tree traversal algorithms',
      'Optimization for strict time and memory complexity limits under competitive constraints',
      'Continuous problem solving across Codeforces, LeetCode, and regional ICPC contests',
    ],
  },
  {
    role: 'Backend Engineering Trainee',
    organization: 'Information Technology Institute (ITI)',
    organizationUrl: 'https://iti.gov.eg/',
    location: 'Ismailia / Remote',
    type: 'Summer Intensive',
    period: 'Summer 2024',
    isActive: false,
    description: 'Specialized intensive engineering track covering backend architecture, .NET systems, and database scalability.',
    bullets: [
      'Architected relational database schemas and optimized complex SQL queries',
      'Implemented clean OOP architectures, repository patterns, and dependency injection',
      'Developed and secured RESTful endpoints with authentication and validation middleware',
    ],
  },
  {
    role: 'Cloud Architecture & Systems Trainee',
    organization: 'National Telecommunication Institute (NTI)',
    organizationUrl: 'https://nti.sci.eg/',
    location: 'Cairo / Remote',
    type: 'Summer Intensive',
    period: 'Summer 2024',
    isActive: false,
    description: 'Engineering training focused on cloud infrastructure paradigms, distributed services, and network fundamentals.',
    bullets: [
      'Explored distributed computing principles, cloud scalability models, and containerization',
      'Hands-on system provisioning, virtualization environments, and microservice deployment',
      'Analyzed high-availability patterns and performance optimization in networked systems',
    ],
  },
  {
    role: 'Backend Member',
    organization: 'Microsoft Student Club SCU',
    location: 'Suez Canal University',
    type: 'Technical Club',
    period: '2023 — 2024',
    isActive: false,
    description: 'Collaborated on software engineering initiatives, technical workshops, and server-side discussions within the university developer ecosystem.',
    bullets: [
      'Delivered peer code reviews and architectural sessions on modern backend stacks',
      'Contributed to student hackathons and collaborative full-stack projects',
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full">
      <h2 className="mb-7 font-display text-2xl uppercase tracking-wide text-foreground sm:text-3xl">
        Experience
      </h2>

      <ol className="relative border-l border-border/80 ms-2 sm:ms-3">
        {EXPERIENCES.map((exp, index) => (
          <li key={`${exp.organization}-${index}`} className="relative flex gap-4 pb-8 last:pb-0 ps-6">
            {/* Timeline Dot */}
            <div className="absolute -start-[7px] top-6">
              <span
                aria-hidden="true"
                className={`flex size-3 rounded-full ring-4 ring-background ${
                  exp.isActive ? 'bg-success animate-pulse' : 'bg-muted/70'
                }`}
              />
            </div>

            {/* Experience Card */}
            <article className="flex-1 rounded-card border border-border bg-surface p-6 shadow-xs transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl tracking-wide text-foreground">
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

                <span className="inline-flex items-center gap-1.5 text-muted">
                  <MapPin className="size-3.5" />
                  {exp.location}
                </span>

                <span className="inline-flex items-center rounded-pill border border-border px-2.5 py-0.5 font-display-alt text-[11px] uppercase tracking-wide text-muted">
                  {exp.type}
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-muted">
                {exp.description}
              </p>

              <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm leading-6 text-muted">
                {exp.bullets.map((bullet, bIndex) => (
                  <li key={bIndex}>{bullet}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
