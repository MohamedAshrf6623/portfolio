import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EDUCATION_DATA, CERTIFICATIONS_LIST } from '@/data/profile';
import { Award, BookOpen, Calendar, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

export function EducationSection() {
  return (
    <section id="education" className="py-20 border-t border-zinc-800/80 bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            badge="Academic Qualifications"
            title="Education & Certifications"
            subtitle="Rigorous engineering foundation in computer systems, architecture, and certified summer training specializations."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Education Degree Card */}
          <div className="lg:col-span-6">
            <Reveal direction="left" delay={100}>
              <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/70 border border-zinc-800 shadow-xl relative overflow-hidden card-hover">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-400 bg-cyan-950/70 border border-cyan-800/70 px-2.5 py-1 rounded-md">
                    Degree Program
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-400 bg-emerald-950/70 border border-emerald-800/70 px-2.5 py-1 rounded-md">
                    Rank: 5th in Cohort
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="text-base font-semibold text-cyan-300 mt-1 font-mono">
                  {EDUCATION_DATA.field}
                </p>

                <div className="mt-4 pt-4 border-t border-zinc-800/80 space-y-3 font-mono text-xs text-zinc-300">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-white font-sans text-sm font-medium">
                      {EDUCATION_DATA.institution}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>{EDUCATION_DATA.period}</span>
                  </div>

                  {EDUCATION_DATA.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                      <span>{EDUCATION_DATA.location}</span>
                    </div>
                  )}

                  <div className="p-3.5 rounded-lg bg-zinc-950/70 border border-zinc-800/80 mt-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-zinc-400 text-xs font-sans">Cumulative GPA</span>
                      <span className="text-emerald-400 font-bold text-sm font-mono">
                        {EDUCATION_DATA.gpa} / 4.00
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 text-xs font-sans">Class Standing</span>
                      <span className="text-cyan-300 font-bold text-sm font-mono">
                        5th Rank
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80">
                  <span className="text-xs font-mono text-zinc-500 block mb-2">
                    Coursework Strengths:
                  </span>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Operating Systems, UNIX Kernel & Process Synchronization</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Data Structures, Graph Algorithms & Complexity Analysis</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Relational Database Management Systems & SQL</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Computer Architecture & Low-Level Hardware Interfacing</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Verified Certifications */}
          <div className="lg:col-span-6 space-y-4">
            <Reveal direction="right" delay={150}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    Verified Certifications
                  </h3>
                </div>
                <span className="text-xs font-mono text-zinc-500">
                  {CERTIFICATIONS_LIST.length} Credentials
                </span>
              </div>
            </Reveal>

            <div className="space-y-3">
              {CERTIFICATIONS_LIST.map((cert, idx) => (
                <Reveal key={idx} direction="up" delay={idx * 75}>
                  <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-emerald-500/40 card-hover transition-all flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-emerald-400 shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-200">
                          {cert.title}
                        </h4>
                        <p className="text-xs font-mono text-zinc-400">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700/60 shrink-0">
                      Verified
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal direction="up" delay={300}>
              <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800 text-xs font-mono text-zinc-400 card-hover">
                <span className="text-zinc-300 font-semibold block mb-0.5">
                  Language Proficiency:
                </span>
                <p className="text-zinc-400">
                  English: <span className="text-zinc-200 font-medium">Intermediate Proficiency</span> (Technical communication, documentation, and reading standards).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
