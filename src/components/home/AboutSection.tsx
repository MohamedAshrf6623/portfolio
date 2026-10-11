import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EDUCATION_DATA, PERSONAL_INFO } from '@/data/profile';
import { Award, BookOpen, Code2, Server, Terminal, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

export function AboutSection() {
  return (
    <section id="about" className="py-20 border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            badge="Engineering Profile"
            title="About Mohamed Ashraf"
            subtitle="A computer engineering foundation focused on system fundamentals, backend architecture, and practical software engineering."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7 space-y-6 text-zinc-300 leading-relaxed text-sm sm:text-base">
            <Reveal direction="up" delay={100}>
              <p>
                I am a Computer Engineering candidate at{' '}
                <strong className="text-white">{EDUCATION_DATA.institution}</strong>, ranked{' '}
                <strong className="text-cyan-400 font-mono">5th in my cohort</strong> with a cumulative GPA of{' '}
                <strong className="text-emerald-400 font-mono">3.75 / 4.00</strong>. My engineering education has provided a rigorous foundation in operating systems, low-level process management, algorithms, data structures, and computer architecture.
              </p>
            </Reveal>

            <Reveal direction="up" delay={150}>
              <p>
                Rather than viewing software solely through superficial UI abstractions, my work focuses on how systems operate under the hood: how processes communicate over pipes and sockets, how data is normalized and indexed in relational and document databases, how inverted indexes optimize search retrieval, and how client-server protocols maintain real-time bidirectional states.
              </p>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <p>
                My hands-on projects reflect this engineering breadth: from implementing a{' '}
                <strong className="text-white">full-stack search engine with PageRank and TF-IDF in Python</strong>, to writing a{' '}
                <strong className="text-white">custom UNIX shell with process piping in C</strong>, to developing a{' '}
                <strong className="text-white">real-time communication platform in Next.js, PostgreSQL, and Socket.io</strong>.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Reveal direction="up" delay={250}>
                <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800/80 card-hover h-full">
                  <div className="flex items-center gap-2 text-cyan-400 font-medium text-sm mb-1">
                    <Server className="w-4 h-4" />
                    <span>Backend & System Architecture</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-normal">
                    Building REST APIs, relational schemas (PostgreSQL, SQL Server), and real-time Socket.io pub/sub handlers with strict authentication.
                  </p>
                </div>
              </Reveal>

              <Reveal direction="up" delay={300}>
                <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800/80 card-hover h-full">
                  <div className="flex items-center gap-2 text-emerald-400 font-medium text-sm mb-1">
                    <Terminal className="w-4 h-4" />
                    <span>Low-Level Systems & C</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-normal">
                    POSIX system calls, process lifecycles (fork, execvp, wait), standard I/O redirection, and pipeline execution.
                  </p>
                </div>
              </Reveal>

              <Reveal direction="up" delay={350}>
                <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800/80 card-hover h-full">
                  <div className="flex items-center gap-2 text-amber-400 font-medium text-sm mb-1">
                    <Code2 className="w-4 h-4" />
                    <span>Information Retrieval & NLP</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-normal">
                    Web crawling, positional inverted indexing, phrase queries, PageRank link graph evaluation, and vector-space TF-IDF ranking.
                  </p>
                </div>
              </Reveal>

              <Reveal direction="up" delay={400}>
                <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800/80 card-hover h-full">
                  <div className="flex items-center gap-2 text-purple-400 font-medium text-sm mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Competitive Problem Solving</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-normal">
                    Practicing data structures and algorithm design through the ICPC competitive programming community.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Column: Academic Credential Card & Photo Holder */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal direction="left" delay={200}>
              <div className="p-6 rounded-xl bg-gradient-to-b from-zinc-900/90 to-zinc-950/90 border border-zinc-800 shadow-xl card-hover">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-3">
                    {/* Photo / Monogram badge */}
                    <div className="w-14 h-14 rounded-xl bg-zinc-800 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono font-bold text-lg shadow-inner">
                      <span>MA</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-base">
                        {PERSONAL_INFO.name}
                      </h3>
                      <p className="text-xs font-mono text-zinc-400">
                        {PERSONAL_INFO.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded bg-emerald-950/70 border border-emerald-800/60 text-emerald-300 font-mono text-xs font-semibold">
                      Rank: 5th
                    </span>
                  </div>
                </div>

                {/* Education details */}
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="flex items-start gap-2.5">
                    <BookOpen className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-zinc-500 block">Degree & Program:</span>
                      <span className="text-zinc-200 font-sans font-medium">
                        {EDUCATION_DATA.degree}, {EDUCATION_DATA.field}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-zinc-500 block">Academic Standing:</span>
                      <span className="text-zinc-200">
                        Cumulative GPA: <strong className="text-emerald-400">{EDUCATION_DATA.gpa}</strong> (5th Class Rank)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Server className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-zinc-500 block">Institution & Timeline:</span>
                      <span className="text-zinc-200">
                        {EDUCATION_DATA.institution} ({EDUCATION_DATA.period})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Core Strengths summary */}
                <div className="mt-5 pt-4 border-t border-zinc-800/80">
                  <span className="text-zinc-500 text-xs font-mono block mb-2">
                    Academic Focus & Systems Fundamentals:
                  </span>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>Operating Systems & Process Concurrency</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>Algorithms, Complexity & Data Structures</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>Database Management & Schema Optimization</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      <span>Computer Architecture & Low-Level Programming</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
