'use client';

import React, { useState } from 'react';
import { Terminal, Copy, Check, CornerDownLeft } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA } from '@/data/profile';

interface TerminalWidgetProps {
  className?: string;
}

export function TerminalWidget({ className = '' }: TerminalWidgetProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'interactive'>('profile');
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; output: string }>>([
    {
      cmd: 'whoami',
      output: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}\nLocation: ${PERSONAL_INFO.location}`,
    },
    {
      cmd: 'cat academic_record.txt',
      output: `Degree: ${EDUCATION_DATA.degree} in ${EDUCATION_DATA.field}\nInstitution: ${EDUCATION_DATA.institution}\nCumulative GPA: ${EDUCATION_DATA.gpa} / 4.00 (Ranked ${EDUCATION_DATA.rank} in cohort)`,
    },
  ]);
  const [copied, setCopied] = useState(false);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = command.trim().toLowerCase();
    if (!trimmed) return;

    let response = '';
    switch (trimmed) {
      case 'help':
        response = 'Available commands: whoami, stack, education, projects, contact, clear';
        break;
      case 'whoami':
        response = `${PERSONAL_INFO.name}\n${PERSONAL_INFO.title}\nBased in ${PERSONAL_INFO.location}`;
        break;
      case 'stack':
        response = 'Languages: C, C++, C#, Python, TypeScript, JavaScript, Shell\nFrameworks: Node.js, NestJS, Next.js, Flask, ASP.NET\nDatabases: PostgreSQL, MongoDB, SQL Server, MySQL, SQLite';
        break;
      case 'education':
        response = `${EDUCATION_DATA.degree} (${EDUCATION_DATA.field})\n${EDUCATION_DATA.institution} | GPA: ${EDUCATION_DATA.gpa} | Rank: ${EDUCATION_DATA.rank}\nOct 2021 – Jul 2026`;
        break;
      case 'projects':
        response = '1. Nexus-Engine: Python Search Engine (PageRank, Inverted Index, TF-IDF)\n2. Talkie: Real-Time Communication Platform (Next.js, WebSockets, PostgreSQL)\n3. Gitsh: Custom CLI Version Control Tool (Python, File System Storage)\n4. Natours: Full-Stack Tour Booking (Express, MongoDB, Stripe)\n5. Linux Shell: Custom C Shell (fork, execvp, pipes, dup2)\n6. Edu Management: Enterprise ASP.NET MVC & SQL Server';
        break;
      case 'contact':
        response = `Email: ${PERSONAL_INFO.email}\nPhone: ${PERSONAL_INFO.phone}\nGitHub: ${PERSONAL_INFO.github}\nLinkedIn: ${PERSONAL_INFO.linkedin}`;
        break;
      case 'clear':
        setHistory([]);
        setCommand('');
        return;
      default:
        response = `command not found: ${trimmed}. Type 'help' for available commands.`;
    }

    setHistory((prev) => [...prev, { cmd: command, output: response }]);
    setCommand('');
  };

  const copySnapshot = () => {
    const text = `Name: ${PERSONAL_INFO.name}\nTitle: ${PERSONAL_INFO.title}\nGPA: ${EDUCATION_DATA.gpa} (Rank: ${EDUCATION_DATA.rank})\nEmail: ${PERSONAL_INFO.email}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`rounded-xl border border-zinc-800/90 bg-[#0d1117] shadow-2xl shadow-black/60 overflow-hidden font-mono text-xs sm:text-sm ${className}`}
    >
      {/* Titlebar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-zinc-400 font-medium text-xs ml-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>mohamed@nashat-workstation:~</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-2.5 py-1 rounded text-xs transition-colors ${
              activeTab === 'profile'
                ? 'bg-zinc-800 text-cyan-300 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            System Status
          </button>
          <button
            onClick={() => setActiveTab('interactive')}
            className={`px-2.5 py-1 rounded text-xs transition-colors ${
              activeTab === 'interactive'
                ? 'bg-zinc-800 text-cyan-300 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Terminal REPL
          </button>
          <button
            onClick={copySnapshot}
            className="p-1 text-zinc-400 hover:text-zinc-200 transition-colors ml-1"
            title="Copy snapshot summary"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-4 sm:p-5 text-zinc-300 leading-relaxed min-h-[300px] max-h-[420px] overflow-y-auto">
        {activeTab === 'profile' ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-zinc-500 text-xs">
              <span className="text-emerald-400">●</span>
              <span>ENVIRONMENT: Production Engineering Profile</span>
              <span className="text-zinc-600">|</span>
              <span>UPTIME: 2021 – Present</span>
            </div>

            <div className="text-zinc-400">
              <span className="text-cyan-400">nashat@cairo:~$</span> fastfetch --format json
            </div>

            <div className="bg-zinc-950/60 rounded-lg p-3.5 border border-zinc-800/60 text-xs leading-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-4">
                <div>
                  <span className="text-zinc-500">Candidate:</span>{' '}
                  <span className="text-zinc-200 font-semibold">{PERSONAL_INFO.name}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Degree:</span>{' '}
                  <span className="text-zinc-200">B.Eng. Computer Engineering</span>
                </div>
                <div>
                  <span className="text-zinc-500">Academic Standing:</span>{' '}
                  <span className="text-emerald-400 font-semibold">GPA {EDUCATION_DATA.gpa} (Rank {EDUCATION_DATA.rank})</span>
                </div>
                <div>
                  <span className="text-zinc-500">Institution:</span>{' '}
                  <span className="text-zinc-200">{EDUCATION_DATA.institution}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Location:</span>{' '}
                  <span className="text-zinc-200">{PERSONAL_INFO.location}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Languages:</span>{' '}
                  <span className="text-zinc-200">English (Intermediate)</span>
                </div>
              </div>
            </div>

            <div className="text-zinc-400 pt-1">
              <span className="text-cyan-400">nashat@cairo:~$</span> ls -l ./featured-systems/
            </div>

            <div className="space-y-1 text-xs text-zinc-300 pl-2">
              <div className="flex items-center justify-between">
                <span className="text-amber-400">drwxr-xr-x nexus-engine/</span>
                <span className="text-zinc-500 text-[11px]">TF-IDF, PageRank, Positional Index</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-cyan-400">drwxr-xr-x talkie/</span>
                <span className="text-zinc-500 text-[11px]">Next.js, Socket.io, PostgreSQL, TypeORM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-purple-400">drwxr-xr-x gitsh/</span>
                <span className="text-zinc-500 text-[11px]">Custom VCS CLI, Objects, Staging, Branching</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-emerald-400">drwxr-xr-x natours/</span>
                <span className="text-zinc-500 text-[11px]">Node.js, Express, MongoDB, Stripe, RBAC</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-400">drwxr-xr-x linux-shell/</span>
                <span className="text-zinc-500 text-[11px]">C, UNIX System Calls, fork, pipes, dup2</span>
              </div>
            </div>

            <div className="pt-2 text-zinc-500 text-[11px] flex items-center justify-between">
              <span>Status: Open for Software Engineering Opportunities</span>
              <span className="text-cyan-400 font-semibold">[Switch to REPL tab to test shell]</span>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-zinc-500 text-xs">
              Interactive portfolio shell. Type <span className="text-cyan-400 font-semibold">help</span> to list available commands.
            </div>

            {history.map((item, idx) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="text-zinc-400">
                  <span className="text-cyan-400">nashat@cairo:~$</span> {item.cmd}
                </div>
                <div className="text-zinc-200 whitespace-pre-line pl-3 border-l border-zinc-800 text-[12px]">
                  {item.output}
                </div>
              </div>
            ))}

            <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 pt-2">
              <span className="text-cyan-400 font-bold shrink-0">nashat@cairo:~$</span>
              <input
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="type 'help', 'stack', 'projects'..."
                className="w-full bg-transparent text-white focus:outline-none font-mono text-xs placeholder:text-zinc-600"
                autoFocus
              />
              <button
                type="submit"
                className="p-1 text-zinc-500 hover:text-cyan-400 transition-colors shrink-0"
                aria-label="Execute command"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
