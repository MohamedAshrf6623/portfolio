'use client';

import React from 'react';
import Image from 'next/image';
import { Terminal, Globe, Search, MessageSquare, Shield, Server, Cpu } from 'lucide-react';

interface ScreenshotMockupProps {
  slug: string;
  title: string;
  imageSrc?: string;
  caption?: string;
  type?: 'browser' | 'terminal' | 'dashboard';
  className?: string;
}

export function ScreenshotMockup({
  slug,
  title,
  imageSrc,
  caption,
  type = 'browser',
  className = '',
}: ScreenshotMockupProps) {
  // If an actual image path is provided later, render the image inside the frame
  if (imageSrc) {
    return (
      <div className={`rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl ${className}`}>
        <div className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border-b border-zinc-800">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-xs font-mono text-zinc-400 ml-2 truncate">{title}</span>
        </div>
        <div className="relative aspect-video w-full bg-zinc-900">
          <Image
            src={imageSrc}
            alt={caption || title}
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>
        {caption && (
          <div className="p-3 text-center text-xs text-zinc-400 border-t border-zinc-800/80 font-mono bg-zinc-950/60">
            {caption}
          </div>
        )}
      </div>
    );
  }

  // High-fidelity schematic technical mockups customized per project
  if (slug === 'nexus-engine') {
    return (
      <div className={`rounded-xl border border-zinc-800 bg-[#0b0f17] overflow-hidden shadow-2xl font-sans ${className}`}>
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 text-xs text-zinc-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-zinc-500 ml-2 hidden sm:inline">localhost:3000 / nexus-engine</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-500">
            <Search className="w-3.5 h-3.5 text-amber-400" />
            <span>Search System Visualizer</span>
          </div>
        </div>

        {/* Content Preview */}
        <div className="p-5 sm:p-7 space-y-5">
          {/* Search Header Bar */}
          <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-900/80 border border-zinc-700/80 shadow-inner">
            <Search className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-sm font-mono text-zinc-200">
              query: &quot;distributed system architecture&quot;
            </span>
            <span className="ml-auto text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-cyan-300 border border-zinc-700">
              TF-IDF + PageRank
            </span>
          </div>

          {/* Pipeline flow indicator */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] font-mono">
            <div className="p-2 rounded bg-zinc-900/60 border border-zinc-800">
              <span className="text-zinc-500 block">1. Crawl</span>
              <span className="text-zinc-300 font-medium">Multi-threaded</span>
            </div>
            <div className="p-2 rounded bg-zinc-900/60 border border-zinc-800">
              <span className="text-zinc-500 block">2. Inverted Index</span>
              <span className="text-zinc-300 font-medium">Positional Postings</span>
            </div>
            <div className="p-2 rounded bg-zinc-900/60 border border-zinc-800">
              <span className="text-zinc-500 block">3. Rank Score</span>
              <span className="text-amber-400 font-medium">TF-IDF + PageRank</span>
            </div>
            <div className="p-2 rounded bg-zinc-900/60 border border-zinc-800">
              <span className="text-zinc-500 block">4. Serving</span>
              <span className="text-emerald-400 font-medium">Cached Response</span>
            </div>
          </div>

          {/* Sample Search Result Items */}
          <div className="space-y-3 pt-1">
            <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700">
              <div className="flex items-center justify-between text-xs">
                <span className="text-cyan-400 font-medium hover:underline">
                  Design Principles of Distributed Systems & Consensus
                </span>
                <span className="font-mono text-[11px] text-amber-400">Score: 0.942 (PageRank: 0.88)</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                ...investigating fault tolerance, positional inverted indexing of network nodes, and leader election protocols...
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700">
              <div className="flex items-center justify-between text-xs">
                <span className="text-cyan-400 font-medium hover:underline">
                  Information Retrieval and Web Crawling Architecture
                </span>
                <span className="font-mono text-[11px] text-amber-400">Score: 0.891 (PageRank: 0.82)</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                ...evaluating vector-space models and term frequencies across distributed collections with inverted indexes...
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 bg-zinc-900/80 border-t border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
          <span>Backend: Python / Flask / MongoDB</span>
          <span className="text-amber-400">Preview UI Schematic</span>
        </div>
      </div>
    );
  }

  if (slug === 'talkie') {
    return (
      <div className={`rounded-xl border border-zinc-800 bg-[#090d14] overflow-hidden shadow-2xl font-sans ${className}`}>
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 text-xs text-zinc-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-zinc-500 ml-2 hidden sm:inline">talkie.app / rooms / engineering</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Socket.io Connected</span>
          </div>
        </div>

        {/* Chat UI Mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[280px]">
          {/* Channels Sidebar */}
          <div className="hidden sm:block sm:col-span-4 border-r border-zinc-800/80 bg-zinc-950/60 p-3 space-y-2 text-xs font-mono">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider block px-2">
              Active Rooms
            </span>
            <div className="px-2.5 py-1.5 rounded bg-zinc-800/90 text-cyan-300 font-medium flex items-center justify-between">
              <span># engineering</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="px-2.5 py-1.5 rounded text-zinc-400 hover:bg-zinc-900 flex items-center justify-between">
              <span># systems-architecture</span>
            </div>
            <div className="px-2.5 py-1.5 rounded text-zinc-400 hover:bg-zinc-900 flex items-center justify-between">
              <span># database-design</span>
            </div>
          </div>

          {/* Conversation Area */}
          <div className="sm:col-span-8 p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              {/* Message 1 */}
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-mono text-cyan-400">
                  MA
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-zinc-200">Mohamed Ashraf</span>
                    <span className="text-[10px] text-zinc-500 font-mono">14:02:11</span>
                  </div>
                  <div className="mt-1 p-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
                    TypeORM schema migrated for PostgreSQL chat rooms. WebSocket authentication handshake active via JWT.
                  </div>
                </div>
              </div>

              {/* Message 2 */}
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-mono text-emerald-400">
                  SR
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-zinc-200">Server Event</span>
                    <span className="text-[10px] font-mono text-emerald-400">ack 200</span>
                  </div>
                  <div className="mt-1 p-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
                    Client subscribed to room channel. Message history successfully fetched from PostgreSQL database.
                  </div>
                </div>
              </div>
            </div>

            {/* Input Bar */}
            <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-900 border border-zinc-800">
              <span className="text-zinc-600 font-mono text-xs">Message #engineering...</span>
              <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-400">
                Socket.emit()
              </span>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 bg-zinc-900/80 border-t border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
          <span>Stack: Next.js / TypeScript / PostgreSQL / Socket.io</span>
          <span className="text-cyan-400">Preview UI Schematic</span>
        </div>
      </div>
    );
  }

  if (slug === 'gitsh') {
    return (
      <div className={`rounded-xl border border-zinc-800 bg-[#0d1117] overflow-hidden shadow-2xl font-mono ${className}`}>
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-zinc-400 ml-2">gitsh-vcs / terminal</span>
          </div>
          <span className="text-purple-400 text-[11px]">Custom Version Control CLI</span>
        </div>

        {/* Terminal Content */}
        <div className="p-4 sm:p-5 text-xs text-zinc-300 space-y-3 leading-relaxed">
          <div>
            <span className="text-purple-400">user@dev:~/project$</span> gitsh init
            <div className="text-zinc-400 pl-3">
              Initialized empty Gitsh repository in /home/user/project/.gitsh/
            </div>
          </div>

          <div>
            <span className="text-purple-400">user@dev:~/project$</span> gitsh add main.py utils.py
            <div className="text-zinc-400 pl-3">
              Staged 2 files in .gitsh/index (computed SHA-1 object blobs)
            </div>
          </div>

          <div>
            <span className="text-purple-400">user@dev:~/project$</span> gitsh commit -m &quot;feat: implement branching mechanics&quot;
            <div className="text-emerald-400 pl-3">
              [main 7f2a1b9] feat: implement branching mechanics
              <div className="text-zinc-500 text-[11px]">
                2 files committed | Tree object: c98d1a | Parent: 000000
              </div>
            </div>
          </div>

          <div>
            <span className="text-purple-400">user@dev:~/project$</span> gitsh branch feature-merge
            <div className="text-zinc-400 pl-3">
              Created branch refs/heads/feature-merge at commit 7f2a1b9
            </div>
          </div>

          <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
            <span>Commands: init, add, commit, branch, merge, checkout</span>
            <span className="text-purple-400">Storage: .gitsh/ file system</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'linux-shell') {
    return (
      <div className={`rounded-xl border border-zinc-800 bg-[#090c10] overflow-hidden shadow-2xl font-mono ${className}`}>
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-zinc-400 ml-2">c-shell / process manager</span>
          </div>
          <span className="text-blue-400 text-[11px]">UNIX System Calls (C)</span>
        </div>

        {/* Terminal Content */}
        <div className="p-4 sm:p-5 text-xs text-zinc-300 space-y-3 leading-relaxed">
          <div>
            <span className="text-blue-400 font-bold">c-shell:~$</span> ls -la | grep .c
            <div className="text-zinc-300 pl-3 space-y-0.5 text-[11px]">
              <div>-rw-r--r-- 1 mohamed staff  8420 shell.c</div>
              <div>-rw-r--r-- 1 mohamed staff  3210 parser.c</div>
              <div>-rw-r--r-- 1 mohamed staff  4180 execute.c</div>
              <div className="text-emerald-400 text-[10px]">
                [pipe() created descriptors: 3, 4 | dup2() redirected stdout to stdin]
              </div>
            </div>
          </div>

          <div>
            <span className="text-blue-400 font-bold">c-shell:~$</span> cat input.txt &gt; output.log
            <div className="text-zinc-400 pl-3 text-[11px]">
              [dup2() set STDOUT_FILENO to output.log | child process exited code 0]
            </div>
          </div>

          <div>
            <span className="text-blue-400 font-bold">c-shell:~$</span> history
            <div className="text-zinc-400 pl-3 space-y-0.5 text-[11px]">
              <div>1 cd /home/mohamed/projects</div>
              <div>2 ls -la | grep .c</div>
              <div>3 cat input.txt &gt; output.log</div>
              <div>4 history</div>
            </div>
          </div>

          <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
            <span>Calls: fork(), execvp(), wait(), dup2(), pipe()</span>
            <span className="text-blue-400">10+ Built-ins</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'natours') {
    return (
      <div className={`rounded-xl border border-zinc-800 bg-[#080d12] overflow-hidden shadow-2xl font-sans ${className}`}>
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 text-xs text-zinc-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-zinc-500 ml-2 hidden sm:inline">natours-api.io / tours / geospatial</span>
          </div>
          <span className="text-emerald-400 text-[11px] font-mono">Stripe & JWT Secured</span>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-zinc-900/70 border border-zinc-800">
              <span className="text-[11px] font-mono text-zinc-500 block">Security Layer</span>
              <span className="text-xs font-semibold text-emerald-400 block mt-0.5">Rate Limit + XSS</span>
              <span className="text-[11px] text-zinc-400 mt-1 block">Helmet, HPP & Sanitization</span>
            </div>

            <div className="p-3 rounded-lg bg-zinc-900/70 border border-zinc-800">
              <span className="text-[11px] font-mono text-zinc-500 block">Database Architecture</span>
              <span className="text-xs font-semibold text-cyan-400 block mt-0.5">MongoDB Geospatial</span>
              <span className="text-[11px] text-zinc-400 mt-1 block">2dsphere $geoWithin & $geoNear</span>
            </div>

            <div className="p-3 rounded-lg bg-zinc-900/70 border border-zinc-800">
              <span className="text-[11px] font-mono text-zinc-500 block">Payment Pipeline</span>
              <span className="text-xs font-semibold text-purple-400 block mt-0.5">Stripe Webhooks</span>
              <span className="text-[11px] text-zinc-400 mt-1 block">Automated booking creation</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800 text-xs font-mono space-y-1.5">
            <div className="text-zinc-400 flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-emerald-400 break-all">GET /api/v1/tours/tours-within/400/center/34.111745,-118.113491/unit/mi</span>
              <span className="text-zinc-500 shrink-0">200 OK</span>
            </div>
            <p className="text-[11px] text-zinc-500">
              Returns filtered tours using spherical geometry and geospatial indexing within 400 miles.
            </p>
          </div>
        </div>

        <div className="px-4 py-2 bg-zinc-900/80 border-t border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
          <span>Node.js / Express / MongoDB / Stripe</span>
          <span className="text-emerald-400">Preview UI Schematic</span>
        </div>
      </div>
    );
  }

  // Default: edu-management-system
  return (
    <div className={`rounded-xl border border-zinc-800 bg-[#090b11] overflow-hidden shadow-2xl font-sans ${className}`}>
      {/* Browser Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 text-xs text-zinc-400 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-zinc-500 ml-2 hidden sm:inline">edu-portal.internal / admin / departments</span>
        </div>
        <span className="text-cyan-400 text-[11px] font-mono">ASP.NET MVC & EF</span>
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
          <div className="p-2.5 rounded bg-zinc-900/60 border border-zinc-800">
            <span className="text-zinc-500 block text-[10px]">Architecture</span>
            <span className="text-zinc-200 font-semibold">ASP.NET MVC</span>
          </div>
          <div className="p-2.5 rounded bg-zinc-900/60 border border-zinc-800">
            <span className="text-zinc-500 block text-[10px]">ORM Layer</span>
            <span className="text-cyan-400 font-semibold">Entity Framework</span>
          </div>
          <div className="p-2.5 rounded bg-zinc-900/60 border border-zinc-800">
            <span className="text-zinc-500 block text-[10px]">Database</span>
            <span className="text-emerald-400 font-semibold">SQL Server</span>
          </div>
          <div className="p-2.5 rounded bg-zinc-900/60 border border-zinc-800">
            <span className="text-zinc-500 block text-[10px]">Security</span>
            <span className="text-amber-400 font-semibold">RBAC Auth</span>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800 text-xs space-y-2">
          <div className="flex items-center justify-between font-semibold text-zinc-200">
            <span>Department & Course Administration</span>
            <span className="text-[11px] font-mono text-zinc-500">Relational CRUD</span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Entities modeled with navigation properties, foreign key constraints, and declarative DataAnnotation form validation.
          </p>
        </div>
      </div>

      <div className="px-4 py-2 bg-zinc-900/80 border-t border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
        <span>C# / ASP.NET MVC / Entity Framework / SQL Server</span>
        <span className="text-cyan-400">Preview UI Schematic</span>
      </div>
    </div>
  );
}
