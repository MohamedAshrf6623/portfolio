'use client';

import React, { useState } from 'react';
import { Search, Database, Cpu, Network, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

interface StageInfo {
  id: string;
  name: string;
  icon: React.ReactNode;
  detail: string;
  metric: string;
}

const PIPELINE_STAGES: StageInfo[] = [
  {
    id: 'crawl',
    name: 'Multi-Threaded Crawler',
    icon: <Network className="w-4 h-4 text-cyan-400" />,
    detail: 'Fetches HTML pages concurrently using thread pools. URL frontier tracks visited domains and avoids cyclic links.',
    metric: 'Frontier Queue + Politeness Check',
  },
  {
    id: 'tokenize',
    name: 'Stemmer & Tokenizer',
    icon: <Cpu className="w-4 h-4 text-emerald-400" />,
    detail: 'Parses DOM, removes stop-words, case-folds tokens, and applies Porter stemming to reduce terms to roots.',
    metric: 'Linguistic Normalization',
  },
  {
    id: 'index',
    name: 'Positional Inverted Index',
    icon: <Database className="w-4 h-4 text-amber-400" />,
    detail: 'Maps each unique term to document IDs and word position offsets to support exact phrase & boolean lookups.',
    metric: 'term -> [doc_id: pos1, pos2...]',
  },
  {
    id: 'rank',
    name: 'TF-IDF & PageRank Fusion',
    icon: <Zap className="w-4 h-4 text-rose-400" />,
    detail: 'Combines vector-space term relevance (TF-IDF) with link-graph authority scores (PageRank eigenvector centrality).',
    metric: 'Score = w1*TFIDF + w2*PageRank',
  },
  {
    id: 'cache',
    name: 'Query Processing & Cache',
    icon: <Search className="w-4 h-4 text-purple-400" />,
    detail: 'Evaluates fuzzy distance, checks high-speed query cache, and returns ranked document list to React UI.',
    metric: 'Cached & Sub-second Response',
  },
];

const PRESET_QUERIES = [
  {
    query: 'distributed systems consensus',
    terms: ['distribut', 'system', 'consensus'],
    results: [
      { doc: 'Doc #412 - Principles of Distributed Consensus', tfidf: '0.94', pagerank: '0.88', total: '0.916' },
      { doc: 'Doc #108 - Raft and Paxos Algorithm Comparison', tfidf: '0.91', pagerank: '0.79', total: '0.862' },
    ],
  },
  {
    query: 'web crawler inverted index',
    terms: ['web', 'crawler', 'invert', 'index'],
    results: [
      { doc: 'Doc #205 - Constructing Positional Inverted Indexes', tfidf: '0.96', pagerank: '0.85', total: '0.916' },
      { doc: 'Doc #088 - Multi-Threaded Web Crawling Design', tfidf: '0.89', pagerank: '0.81', total: '0.858' },
    ],
  },
];

export function SearchEngineVisualizer() {
  const [selectedStage, setSelectedStage] = useState<string>('rank');
  const [activeQueryIndex, setActiveQueryIndex] = useState(0);

  const activePreset = PRESET_QUERIES[activeQueryIndex];
  const activeStage = PIPELINE_STAGES.find((s) => s.id === selectedStage) || PIPELINE_STAGES[3];

  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#080c14] overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-amber-400 bg-amber-950/70 border border-amber-800/70 px-2.5 py-1 rounded-md inline-block mb-1.5">
            Architecture Blueprint
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Nexus-Engine Query & Ranking Pipeline
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-500">Preset Query:</span>
          {PRESET_QUERIES.map((pq, idx) => (
            <button
              key={idx}
              onClick={() => setActiveQueryIndex(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                activeQueryIndex === idx
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-semibold'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
              }`}
            >
              #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Pipeline Flow Stages */}
      <div>
        <span className="text-xs font-mono text-zinc-500 block mb-3">
          Pipeline Flow (Click stage to inspect implementation mechanics):
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-2.5">
          {PIPELINE_STAGES.map((stage) => {
            const isSelected = selectedStage === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setSelectedStage(stage.id)}
                className={`p-3 sm:p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[6.5rem] sm:h-28 ${
                  isSelected
                    ? 'bg-zinc-850 border-amber-500/80 shadow-lg shadow-amber-950/20 bg-zinc-800/90'
                    : 'bg-zinc-900/50 border-zinc-800/80 hover:bg-zinc-900 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  {stage.icon}
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                </div>
                <div>
                  <span className="text-xs font-semibold text-zinc-200 block truncate">
                    {stage.name}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500 block truncate mt-0.5">
                    {stage.metric}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Stage Inspector Panel */}
      <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800/90 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {activeStage.icon}
            <h4 className="text-sm font-semibold text-white font-mono">
              Stage Inspector: {activeStage.name}
            </h4>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-amber-300">
            {activeStage.metric}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
          {activeStage.detail}
        </p>

        {/* Live Simulation with Selected Preset Query */}
        <div className="pt-3 border-t border-zinc-900 space-y-3 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-zinc-500">Live Input Query:</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-cyan-300 font-semibold">
              &quot;{activePreset.query}&quot;
            </span>
            <span className="text-zinc-600">→</span>
            <span className="text-zinc-500">Normalized Stems:</span>
            {activePreset.terms.map((t) => (
              <span key={t} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-emerald-400">
                {t}
              </span>
            ))}
          </div>

          <div className="space-y-2 pt-2">
            <span className="text-zinc-500 block text-[11px]">Ranked Evaluation Output:</span>
            <div className="space-y-1.5">
              {activePreset.results.map((res, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg bg-zinc-900/70 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-zinc-200 font-semibold text-xs sm:text-sm">{res.doc}</span>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] text-zinc-400">
                    <span>TF-IDF: <strong className="text-cyan-400">{res.tfidf}</strong></span>
                    <span>PageRank: <strong className="text-emerald-400">{res.pagerank}</strong></span>
                    <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300 font-bold">
                      Combined: {res.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
