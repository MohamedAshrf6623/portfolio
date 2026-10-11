'use client';

import React, { useState } from 'react';
import { Send, Radio, Lock, ShieldCheck, RefreshCw } from 'lucide-react';

interface EventLog {
  time: string;
  type: 'handshake' | 'join' | 'message' | 'ack';
  detail: string;
}

export function WebSocketInspector() {
  const [room, setRoom] = useState('engineering');
  const [inputMsg, setInputMsg] = useState('');
  const [logs, setLogs] = useState<EventLog[]>([
    {
      time: '14:20:01',
      type: 'handshake',
      detail: 'HTTP Upgrade -> WebSocket [JWT Verified: user_id=usr_9281, role=member]',
    },
    {
      time: '14:20:02',
      type: 'join',
      detail: 'socket.join("room:engineering") -> Subscribed to channel broadcast',
    },
    {
      time: '14:20:03',
      type: 'ack',
      detail: 'TypeORM: Fetched last 50 messages from PostgreSQL table "messages" where room_id="room:engineering"',
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const now = new Date().toTimeString().split(' ')[0];
    const newLogs: EventLog[] = [
      ...logs,
      {
        time: now,
        type: 'message',
        detail: `socket.emit("send_message", { room: "${room}", content: "${inputMsg.trim()}" })`,
      },
      {
        time: now,
        type: 'ack',
        detail: `PostgreSQL INSERT executed (TypeORM MessageEntity saved, id=msg_${Math.floor(100 + Math.random() * 900)}). Broadcasted to room subscribers.`,
      },
    ];

    setLogs(newLogs);
    setInputMsg('');
  };

  const resetLogs = () => {
    setLogs([
      {
        time: '14:20:01',
        type: 'handshake',
        detail: 'HTTP Upgrade -> WebSocket [JWT Verified: user_id=usr_9281, role=member]',
      },
      {
        time: '14:20:02',
        type: 'join',
        detail: `socket.join("room:${room}") -> Subscribed to channel broadcast`,
      },
    ]);
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#090d15] overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-400 bg-cyan-950/70 border border-cyan-800/70 px-2.5 py-1 rounded-md inline-block mb-1.5">
            Real-Time State Simulator
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Talkie Socket.io Handshake & Event Pipeline
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetLogs}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Log</span>
          </button>
        </div>
      </div>

      {/* Status Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-zinc-300">Socket Protocol</span>
          </div>
          <span className="text-emerald-400 font-semibold">ESTABLISHED</span>
        </div>

        <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <span className="text-zinc-300">Auth Token</span>
          </div>
          <span className="text-cyan-400 font-semibold">JWT Verified</span>
        </div>

        <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span className="text-zinc-300">Persistence</span>
          </div>
          <span className="text-purple-400 font-semibold">PostgreSQL (TypeORM)</span>
        </div>
      </div>

      {/* Live Event Stream */}
      <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/90 font-mono text-xs space-y-2.5 min-h-[180px] max-h-[260px] overflow-y-auto">
        <div className="text-[11px] text-zinc-500 pb-1 border-b border-zinc-900">
          EVENT STREAM LOG (Low-Latency Pub/Sub):
        </div>

        {logs.map((log, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <span className="text-zinc-600 text-[11px] shrink-0">{log.time}</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold shrink-0 ${
                log.type === 'handshake'
                  ? 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                  : log.type === 'join'
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  : log.type === 'message'
                  ? 'bg-amber-950 text-amber-400 border border-amber-800'
                  : 'bg-purple-950 text-purple-400 border border-purple-800'
              }`}
            >
              {log.type}
            </span>
            <span className="text-zinc-300 leading-tight break-words min-w-0">{log.detail}</span>
          </div>
        ))}
      </div>

      {/* Simulator message trigger */}
      <form onSubmit={handleSend} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <select
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 focus:outline-none shrink-0"
        >
          <option value="engineering">#engineering</option>
          <option value="systems">#systems</option>
          <option value="database">#database</option>
        </select>
        <input
          type="text"
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          placeholder="Simulate dispatching a chat event..."
          className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-200 focus:outline-none focus:border-cyan-500"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-mono font-semibold transition-colors shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Emit Event</span>
        </button>
      </form>
    </div>
  );
}
