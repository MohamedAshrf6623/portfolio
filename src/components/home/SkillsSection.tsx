import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SKILL_CATEGORIES } from '@/data/profile';
import { Code2, Server, Database, Wrench, Binary } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Languages': <Code2 className="w-4 h-4 text-cyan-400" />,
  'Frameworks & Technologies': <Server className="w-4 h-4 text-emerald-400" />,
  'Databases': <Database className="w-4 h-4 text-amber-400" />,
  'Developer Tools & ORMs': <Wrench className="w-4 h-4 text-purple-400" />,
  'Engineering Fundamentals': <Binary className="w-4 h-4 text-rose-400" />,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 border-t border-zinc-800/80 bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            badge="Technical Competencies"
            title="Skills & Tooling"
            subtitle="Direct technical proficiency across system languages, backend frameworks, database engines, and software engineering principles."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, index) => (
            <Reveal
              key={cat.title}
              direction="up"
              delay={index * 80}
              className="h-full"
            >
              <div className="p-6 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-cyan-500/40 card-hover h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="p-2 rounded-lg bg-zinc-800 border border-zinc-700/60">
                      {CATEGORY_ICONS[cat.title] || <Code2 className="w-4 h-4 text-cyan-400" />}
                    </div>
                    <h3 className="text-base font-semibold text-white tracking-tight">
                      {cat.title}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono bg-zinc-800/80 text-zinc-200 border border-zinc-700/70 hover:border-cyan-500/60 hover:text-white hover:bg-zinc-800 transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>Verified in projects</span>
                  <span className="text-zinc-400">{cat.skills.length} skills</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
