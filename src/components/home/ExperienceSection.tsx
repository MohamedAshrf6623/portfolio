import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TRAINING_EXPERIENCE, TECHNICAL_ACTIVITIES } from '@/data/profile';
import { GraduationCap, Users, Trophy, Terminal } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            badge="Professional Development"
            title="Training & Technical Activities"
            subtitle="Specialized summer engineering programs, cloud architecture training, and student developer community leadership."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Summer Trainings & Programs */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal direction="left" delay={100}>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Summer Engineering Trainings & Courses
                </h3>
              </div>
            </Reveal>

            <div className="space-y-4">
              {TRAINING_EXPERIENCE.map((item, idx) => (
                <Reveal key={idx} direction="up" delay={idx * 75}>
                  <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-cyan-500/40 card-hover transition-all flex flex-col justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <h4 className="text-sm sm:text-base font-semibold text-zinc-100">
                        {item.title}
                      </h4>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/60 self-start sm:self-auto">
                        {item.institution}
                      </span>
                    </div>

                    {item.description && (
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: Technical Activities */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal direction="right" delay={150}>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Technical Community & Activities
                </h3>
              </div>
            </Reveal>

            <div className="space-y-4">
              {TECHNICAL_ACTIVITIES.map((act, idx) => (
                <Reveal key={idx} direction="right" delay={idx * 100}>
                  <div className="p-5 rounded-xl bg-gradient-to-br from-zinc-900/80 to-zinc-950/80 border border-zinc-800/80 hover:border-emerald-500/40 card-hover transition-all">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          {act.role.includes('Competitive') ? (
                            <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                          ) : (
                            <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          <h4 className="text-sm font-semibold text-white">
                            {act.role}
                          </h4>
                        </div>
                        <p className="text-xs font-mono text-cyan-400 mt-0.5">
                          {act.organization}
                        </p>
                      </div>
                      {act.location && (
                        <span className="text-[11px] font-mono text-zinc-500">
                          {act.location}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {act.focus}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Note on positioning */}
            <Reveal direction="up" delay={300}>
              <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80 text-xs font-mono text-zinc-400 space-y-1 card-hover">
                <span className="text-zinc-500 block">Positioning Note:</span>
                <p className="text-[12px] text-zinc-300">
                  These student activities and competitive programming forums represent dedicated community collaboration and technical skill building throughout university studies.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
