'use client';

import React, { useState } from 'react';
import { Terminal, CornerDownLeft, Play } from 'lucide-react';

interface InteractiveShellProps {
  mode: 'linux-shell' | 'gitsh';
  className?: string;
}

export function InteractiveShell({ mode, className = '' }: InteractiveShellProps) {
  const isLinux = mode === 'linux-shell';
  const promptText = isLinux ? 'c-shell:~$ ' : 'user@dev:~/repo$ ';
  
  const initialHistory = isLinux
    ? [
        {
          cmd: 'ls -la | grep .c',
          output: '-rw-r--r-- 1 mohamed staff 8420 shell.c\n-rw-r--r-- 1 mohamed staff 3210 parser.c\n-rw-r--r-- 1 mohamed staff 4180 execute.c\n[Pipe descriptor 3 closed, dup2(pipefd[1], STDOUT) executed]',
        },
        {
          cmd: 'history',
          output: '1 cd /home/mohamed/c-shell\n2 ls -la | grep .c\n3 history',
        },
      ]
    : [
        {
          cmd: 'gitsh status',
          output: 'On branch main\nChanges to be committed:\n  (use "gitsh rm --cached <file>..." to unstage)\n\tnew file:   main.py\n\tnew file:   utils.py',
        },
        {
          cmd: 'gitsh log',
          output: '* commit 7f2a1b9 (HEAD -> main)\n  Author: Mohamed Ashraf <mohamed.ashraf.w12345@gmail.com>\n  Date:   2025\n\n      feat: implement branching and staging objects',
        },
      ];

  const sampleCommands = isLinux
    ? ['help', 'pwd', 'history', 'echo Systems Engineering in C', 'cat input.txt > output.log']
    : ['gitsh status', 'gitsh log', 'gitsh branch', 'gitsh commit -m "update index"', 'help'];

  const [history, setHistory] = useState(initialHistory);
  const [inputVal, setInputVal] = useState('');

  const executeCmd = (commandToRun: string) => {
    const trimmed = commandToRun.trim();
    if (!trimmed) return;

    let res = '';
    if (isLinux) {
      if (trimmed === 'help') {
        res = 'Built-in commands: cd <dir>, pwd, echo <text>, history, exit, clear, help.\nExternal commands: fork() + execvp() with pipes (|) and redirection (<, >).';
      } else if (trimmed === 'pwd') {
        res = '/home/mohamed/projects/linux-shell';
      } else if (trimmed.startsWith('echo ')) {
        res = trimmed.substring(5);
      } else if (trimmed === 'history') {
        res = history.map((h, i) => `${i + 1} ${h.cmd}`).join('\n') + `\n${history.length + 1} history`;
      } else if (trimmed.includes('|')) {
        res = `[Pipes IPC]: Created pipe descriptors with pipe(pipefd). Spawned child processes via fork(). Standard I/O re-routed with dup2().`;
      } else if (trimmed.includes('>')) {
        res = `[I/O Redirection]: Opened file with O_CREAT | O_WRONLY | O_TRUNC flags. dup2() replaced STDOUT_FILENO.`;
      } else if (trimmed === 'clear') {
        setHistory([]);
        setInputVal('');
        return;
      } else {
        res = `[execvp executed]: child process (PID: ${Math.floor(1000 + Math.random() * 9000)}) exited normally with status 0.`;
      }
    } else {
      // Gitsh mode
      if (trimmed === 'help') {
        res = 'Gitsh commands: gitsh init, gitsh add <files>, gitsh commit -m <msg>, gitsh branch <name>, gitsh checkout <target>, gitsh merge <branch>, gitsh log, gitsh status, clear.';
      } else if (trimmed === 'gitsh status') {
        res = 'On branch main\nNothing to commit, working tree clean (.gitsh/index up to date).';
      } else if (trimmed === 'gitsh log') {
        res = 'commit 7f2a1b9 (HEAD -> main)\nAuthor: Mohamed Ashraf\nTree: sha1:c81d2a\nParent: 000000\n\n    feat: implement branching and staging objects';
      } else if (trimmed.startsWith('gitsh branch')) {
        const parts = trimmed.split(' ');
        const branchName = parts[2] || 'feature';
        res = `Created branch refs/heads/${branchName} at commit 7f2a1b9`;
      } else if (trimmed.startsWith('gitsh commit')) {
        res = `[main 9d4f2a1] commit recorded in .gitsh/objects/\n1 file changed, 1 insertion(+)\nUpdated HEAD ref to 9d4f2a1`;
      } else if (trimmed.startsWith('gitsh add')) {
        res = `Computed SHA-1 content hashes for staged files. Updated .gitsh/index mapping.`;
      } else if (trimmed === 'clear') {
        setHistory([]);
        setInputVal('');
        return;
      } else {
        res = `gitsh: '${trimmed}' executed. Type 'help' for supported commands.`;
      }
    }

    setHistory((prev) => [...prev, { cmd: trimmed, output: res }]);
    setInputVal('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCmd(inputVal);
  };

  return (
    <div className={`rounded-xl border border-zinc-800 bg-[#070a0f] overflow-hidden shadow-2xl font-mono text-xs sm:text-sm ${className}`}>
      {/* Titlebar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-zinc-900 border-b border-zinc-800 gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80 shrink-0" />
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/80 shrink-0" />
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/80 shrink-0" />
          <span className="text-zinc-400 font-medium ml-1.5 flex items-center gap-1.5 text-[11px] sm:text-xs truncate">
            <Terminal className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">{isLinux ? 'c-shell (UNIX syscalls)' : 'gitsh terminal (.gitsh/)'}</span>
          </span>
        </div>
        <button
          onClick={() => setHistory([])}
          className="text-[11px] sm:text-xs text-zinc-500 hover:text-zinc-300 font-mono shrink-0 cursor-pointer"
        >
          Clear
        </button>
      </div>

      {/* Suggested commands */}
      <div className="px-3 sm:px-4 py-2 bg-zinc-950/60 border-b border-zinc-800/60 flex items-center gap-1.5 sm:gap-2 flex-wrap text-xs">
        <span className="text-zinc-500 text-[11px]">Quick Run:</span>
        {sampleCommands.map((sc, i) => (
          <button
            key={i}
            onClick={() => executeCmd(sc)}
            className="px-2 py-0.5 rounded bg-zinc-800/80 hover:bg-zinc-700 text-cyan-300 border border-zinc-700/60 text-[11px] cursor-pointer flex items-center gap-1"
          >
            <Play className="w-2.5 h-2.5 text-cyan-400" />
            <span>{sc}</span>
          </button>
        ))}
      </div>

      {/* Terminal Output */}
      <div className="p-3.5 sm:p-5 text-zinc-300 space-y-3 min-h-[200px] max-h-[380px] overflow-y-auto leading-relaxed">
        {history.map((h, idx) => (
          <div key={idx} className="space-y-1">
            <div className="text-zinc-400 font-semibold break-words">
              <span className="text-cyan-400">{promptText}</span>
              <span>{h.cmd}</span>
            </div>
            <div className="text-zinc-300 whitespace-pre-wrap break-words pl-3 border-l-2 border-zinc-800 text-xs">
              {h.output}
            </div>
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2">
          <span className="text-cyan-400 font-bold shrink-0 text-[11px] sm:text-xs">{promptText}</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type command here..."
            className="flex-1 min-w-0 bg-transparent text-white focus:outline-none text-xs font-mono placeholder:text-zinc-600"
          />
          <button type="submit" className="p-1 text-zinc-500 hover:text-cyan-400 shrink-0 cursor-pointer">
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
