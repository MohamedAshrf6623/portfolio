'use client';

import React from 'react';
import {
  Code,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Layers,
  Server,
  Terminal,
  Workflow,
  Globe,
} from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

interface SkillItem {
  name: string;
  category: string;
  icon: React.ReactNode;
  color: string;
}

const ALL_SKILLS: SkillItem[] = [
  { name: 'TypeScript', category: 'Language', icon: <FileCode className="size-4" />, color: 'text-blue-500' },
  { name: 'Next.js', category: 'Framework', icon: <Globe className="size-4" />, color: 'text-zinc-400' },
  { name: 'React', category: 'Frontend', icon: <Layers className="size-4" />, color: 'text-cyan-400' },
  { name: 'Node.js', category: 'Backend', icon: <Server className="size-4" />, color: 'text-emerald-500' },
  { name: 'Python', category: 'Language', icon: <Code className="size-4" />, color: 'text-amber-400' },
  { name: 'C / C++', category: 'Systems', icon: <Cpu className="size-4" />, color: 'text-sky-400' },
  { name: 'PostgreSQL', category: 'Database', icon: <Database className="size-4" />, color: 'text-indigo-400' },
  { name: 'MongoDB', category: 'Database', icon: <Database className="size-4" />, color: 'text-emerald-400' },
  { name: 'Socket.io', category: 'Real-Time', icon: <Workflow className="size-4" />, color: 'text-rose-400' },
  { name: 'Tailwind CSS', category: 'Styling', icon: <Layers className="size-4" />, color: 'text-cyan-500' },
  { name: 'Docker', category: 'DevOps', icon: <Server className="size-4" />, color: 'text-blue-400' },
  { name: 'Git', category: 'Tooling', icon: <GitBranch className="size-4" />, color: 'text-orange-500' },
  { name: 'Linux / UNIX', category: 'Systems', icon: <Terminal className="size-4" />, color: 'text-yellow-500' },
  { name: 'Express / NestJS', category: 'Backend', icon: <Server className="size-4" />, color: 'text-red-500' },
  { name: 'REST APIs', category: 'Architecture', icon: <Workflow className="size-4" />, color: 'text-purple-400' },
];

export function SkillsSection() {
  return (
    <section id="skills" className="w-full overflow-hidden">
      <Reveal direction="up" delay={0}>
        <h2 className="mb-6 sm:mb-7 font-display text-2xl uppercase tracking-wide text-foreground sm:text-3xl">
          Skills
        </h2>
      </Reveal>

      <Reveal direction="up" delay={50}>
        <div className="logoloop w-full overflow-hidden" role="region" aria-label="Skills Marquee">
          <div className="logoloop__track">
            {/* List 1 */}
            <ul className="logoloop__list" role="list">
              {ALL_SKILLS.map((skill) => (
                <li key={`skill-1-${skill.name}`} className="shrink-0">
                  <span className="group inline-flex items-center gap-2 rounded-[14px] border border-border bg-surface px-4 sm:px-5 py-2.5 sm:py-3 text-[12px] sm:text-[13px] font-semibold text-foreground transition-all duration-300 hover:border-transparent hover:shadow-lg hover:-translate-y-1 cursor-default shadow-xs hover:bg-surface-hover">
                    <span className={`${skill.color} transition-transform duration-300 group-hover:scale-125`}>
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                    <span className="hidden sm:inline text-[10px] text-muted font-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {skill.category}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            {/* List 2 (Duplicate for infinite seamless loop) */}
            <ul className="logoloop__list" role="list" aria-hidden="true">
              {ALL_SKILLS.map((skill) => (
                <li key={`skill-2-${skill.name}`} className="shrink-0">
                  <span className="group inline-flex items-center gap-2 rounded-[14px] border border-border bg-surface px-4 sm:px-5 py-2.5 sm:py-3 text-[12px] sm:text-[13px] font-semibold text-foreground transition-all duration-300 hover:border-transparent hover:shadow-lg hover:-translate-y-1 cursor-default shadow-xs hover:bg-surface-hover">
                    <span className={`${skill.color} transition-transform duration-300 group-hover:scale-125`}>
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                    <span className="hidden sm:inline text-[10px] text-muted font-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {skill.category}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
