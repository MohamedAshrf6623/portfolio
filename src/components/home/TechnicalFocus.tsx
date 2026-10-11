import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TECHNICAL_FOCUS_AREAS } from '@/data/profile';
import { Database, Layers, Terminal, Search, GitBranch, Cpu, Activity } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import Link from 'next/link';

const ICON_MAP: Record<string, React.ReactNode> = {
  'backend-engineering': <Database className="w-5 h-5 text-cyan-400" />,
  'fullstack-realtime': <Layers className="w-5 h-5 text-emerald-400" />,
  'search-ir': <Search className="w-5 h-5 text-amber-400" />,
  'systems-programming': <Terminal className="w-5 h-5 text-blue-400" />,
  'version-control': <GitBranch className="w-5 h-5 text-purple-400" />,
  'databases': <Cpu className="w-5 h-5 text-teal-400" />,
  'problem-solving': <Activity className="w-5 h-5 text-rose-400" />,
};

export function TechnicalFocus() {
  return (
    <section id="focus" className="py-20 border-t border-zinc-800/80 bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            badge="Core Capabilities"
            title="Technical Focus Areas"
            subtitle="Engineering specializations grounded in actual project implementations, low-level mechanics, and academic coursework."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNICAL_FOCUS_AREAS.map((area, index) => (
            <Reveal
              key={area.id}
              direction="up"
              delay={index * 75}
              className="h-full"
            >
              <div className="flex flex-col justify-between p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-cyan-500/40 card-hover h-full group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-lg bg-zinc-800/80 border border-zinc-700/60 group-hover:scale-110 group-hover:border-cyan-500/50 transition-all duration-300">
                      {ICON_MAP[area.id] || <Terminal className="w-5 h-5 text-cyan-400" />}
                    </div>
                    <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                      {area.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2 tracking-tight group-hover:text-cyan-300 transition-colors">
                    {area.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                    {area.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 text-xs">
                  <span className="text-zinc-500 font-mono block mb-1">Project Evidence:</span>
                  <p className="text-zinc-300 italic text-[12px] leading-relaxed">
                    {area.evidence}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={200}>
          <div className="mt-10 p-4 rounded-xl bg-zinc-950/70 border border-zinc-800 text-center flex flex-col sm:flex-row items-center justify-between gap-4 card-hover">
            <div className="text-left">
              <span className="text-xs font-mono text-zinc-400 block">
                Want to see how these capabilities translate into software systems?
              </span>
              <span className="text-sm font-semibold text-zinc-200">
                Explore in-depth technical breakdowns across 6 core projects.
              </span>
            </div>
            <Link
              href="/#projects"
              className="px-4 py-2 rounded-lg text-xs font-mono font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all shrink-0"
            >
              Go to Projects ↓
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
