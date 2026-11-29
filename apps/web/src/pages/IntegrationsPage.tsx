// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import {
  Compass,
  Sparkles,
  Box,
  Activity,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Cpu,
  Layers,
  Database,
  Search,
} from 'lucide-react';

export const IntegrationsPage: React.FC = () => {
  const navigate = useNavigate();
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const { data: codeKnowledgeStatus } = useQuery({
    queryKey: ['code-knowledge-status'],
    queryFn: api.getCodeKnowledgeStatus,
    staleTime: 30000,
  });

  const { data: systemStatus } = useQuery({
    queryKey: ['system-status'],
    queryFn: api.getSystemStatus,
    staleTime: 30000,
  });

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(key);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  return (
    <div className="w-full bg-[#F4F0EC] text-[#252122] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header Hero */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span className="text-[11px] font-mono font-medium text-[#252122] tracking-wider uppercase">
              Ecosystem & Integrations
            </span>
            <span className="text-black/15">•</span>
            <span className="text-[#78716C] font-mono text-[11px]">v0.1.0</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#252122]">
            Connect RIFT with your stack
          </h1>

          <p className="text-sm sm:text-base text-[#5A5553] leading-relaxed">
            Connect codebase knowledge graphs, counterfactual AI auditors, isolated sandboxes,
            and telemetry exporters to observe and debug autonomous agent execution safely.
          </p>
        </div>

        {/* Integration Grid (4 Core Integrations) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Graphify AST Knowledge Graph */}
          <div className="bg-white rounded-3xl border border-black/[0.08] shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#7F52FF]/10 border border-[#7F52FF]/20 flex items-center justify-center text-[#7F52FF]">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#252122]">
                      Graphify AST Knowledge Graph
                    </h2>
                    <span className="text-xs text-[#78716C] font-mono">
                      Static Code AST · Tree-sitter
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20">
                  {codeKnowledgeStatus?.status === 'ready'
                    ? `Ready (${codeKnowledgeStatus.node_count} nodes)`
                    : 'v0.9.92'}
                </span>
              </div>

              <p className="text-xs text-[#5A5553] leading-relaxed">
                Generates a deterministic source-code knowledge graph using local AST parsers.
                When agents perform destructive or unexpected tool calls, RIFT maps those calls
                directly to actual code symbols and communities.
              </p>

              {/* Architecture Diagram */}
              <div className="p-3.5 bg-[#252122] rounded-2xl border border-white/10 text-[#F4F0EC] font-mono text-[11px] space-y-2.5">
                <div className="flex items-center justify-between text-white/50 text-[10px] pb-1.5 border-b border-white/10">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                    AST INGESTION PIPELINE
                  </span>
                  <span className="text-white/40">Zero Vector Embeddings</span>
                </div>
                <div className="flex items-center justify-between gap-1.5 text-center pt-1">
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#10B981] font-bold block text-xs">AST Parser</span>
                    <span className="text-[10px] text-white/50">Tree-sitter</span>
                  </div>
                  <span className="text-white/30 font-bold">→</span>
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#7F52FF] font-bold block text-xs">Graph JSON</span>
                    <span className="text-[10px] text-white/50">1,478 nodes</span>
                  </div>
                  <span className="text-white/30 font-bold">→</span>
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#FF6E00] font-bold block text-xs">Investigation</span>
                    <span className="text-[10px] text-white/50">Code Proof</span>
                  </div>
                </div>
              </div>

              {/* Code Snippet */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#78716C] text-[11px]">Generate Graph:</span>
                  <button
                    onClick={() =>
                      handleCopy(
                        'graphify',
                        'graphify extract . --code-only\ngraphify cluster-only . --no-label'
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#5A5553] hover:text-[#252122]"
                  >
                    {copiedSnippet === 'graphify' ? (
                      <>
                        <Check className="w-3 h-3 text-[#10B981]" />
                        <span className="text-[#10B981]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-[#252122] p-3 rounded-2xl border border-white/10 font-mono text-[11px] text-[#F4F0EC]">
                  <code>graphify update .</code>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
              <span className="text-xs text-[#78716C] font-sans">
                Status: {codeKnowledgeStatus?.status === 'ready' ? 'Active & Ready' : 'Standby'}
              </span>
              <button
                onClick={() => navigate('/settings')}
                className="btn-dark text-xs py-1.5 px-3.5"
              >
                <span>Manage in Settings</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card 2: Google Gemma 4 & Argon */}
          <div className="bg-white rounded-3xl border border-black/[0.08] shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#7F52FF]/10 border border-[#7F52FF]/20 flex items-center justify-center text-[#7F52FF]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#252122]">
                      Google Gemma 4 & Argon AI
                    </h2>
                    <span className="text-xs text-[#78716C] font-mono">
                      Counterfactual Reasoning · Local Ollama / Vertex
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#7F52FF]/10 text-[#7F52FF] border border-[#7F52FF]/20">
                  Argon v1.0
                </span>
              </div>

              <p className="text-xs text-[#5A5553] leading-relaxed">
                Autonomous counterfactual investigation engine. Gemma compares what the agent planned
                with what tools actually executed, identifying the first point of divergence and proposing
                sound corrective actions.
              </p>

              {/* Architecture Diagram */}
              <div className="p-3.5 bg-[#252122] rounded-2xl border border-white/10 text-[#F4F0EC] font-mono text-[11px] space-y-2.5">
                <div className="flex items-center justify-between text-white/50 text-[10px] pb-1.5 border-b border-white/10">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#7F52FF]" />
                    DISCREPANCY DETECTOR
                  </span>
                  <span className="text-white/40">Autonomous Reasoning</span>
                </div>
                <div className="flex items-center justify-between gap-1.5 text-center pt-1">
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#7F52FF] font-bold block text-xs">Plan Telemetry</span>
                    <span className="text-[10px] text-white/50">Agent Intent</span>
                  </div>
                  <span className="text-white/30 font-bold">→</span>
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#FF6E00] font-bold block text-xs">Gemma Model</span>
                    <span className="text-[10px] text-white/50">Delta Eval</span>
                  </div>
                  <span className="text-white/30 font-bold">→</span>
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#10B981] font-bold block text-xs">Root Cause</span>
                    <span className="text-[10px] text-white/50">Causal Fix</span>
                  </div>
                </div>
              </div>

              {/* Code Snippet */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#78716C] text-[11px]">Local Ollama Setup:</span>
                  <button
                    onClick={() =>
                      handleCopy('gemma', 'ollama pull gemma:7b-instruct\nollama run gemma:7b-instruct')
                    }
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#5A5553] hover:text-[#252122]"
                  >
                    {copiedSnippet === 'gemma' ? (
                      <>
                        <Check className="w-3 h-3 text-[#10B981]" />
                        <span className="text-[#10B981]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-[#252122] p-3 rounded-2xl border border-white/10 font-mono text-[11px] text-[#F4F0EC]">
                  <code>ollama pull gemma:7b-instruct && ollama run gemma:7b-instruct</code>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
              <span className="text-xs text-[#78716C] font-sans">Provider: Local Ollama / Cloud</span>
              <button
                onClick={() => navigate('/investigations')}
                className="btn-dark text-xs py-1.5 px-3.5"
              >
                <span>Open Investigations</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card 3: Docker Isolated Sandbox Replay */}
          <div className="bg-white rounded-3xl border border-black/[0.08] shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#FF6E00]/10 border border-[#FF6E00]/20 flex items-center justify-center text-[#FF6E00]">
                    <Box className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#252122]">Docker Replay Sandbox</h2>
                    <span className="text-xs text-[#78716C] font-mono">
                      Isolated Execution · Container Sandboxing
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#FF6E00]/10 text-[#FF6E00] border border-[#FF6E00]/20">
                  Docker Scratch
                </span>
              </div>

              <p className="text-xs text-[#5A5553] leading-relaxed">
                Execute agent replay scripts and counterfactual hypotheses in ephemeral, network-isolated
                Docker containers. Verifies bugfixes before they reach production servers.
              </p>

              {/* Architecture Diagram */}
              <div className="p-3.5 bg-[#252122] rounded-2xl border border-white/10 text-[#F4F0EC] font-mono text-[11px] space-y-2.5">
                <div className="flex items-center justify-between text-white/50 text-[10px] pb-1.5 border-b border-white/10">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF6E00]" />
                    CONTAINER LIFECYCLE
                  </span>
                  <span className="text-white/40">Read-only Host Mount</span>
                </div>
                <div className="flex items-center justify-between gap-1.5 text-center pt-1">
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#7F52FF] font-bold block text-xs">Snapshot</span>
                    <span className="text-[10px] text-white/50">FS State</span>
                  </div>
                  <span className="text-white/30 font-bold">→</span>
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#FF6E00] font-bold block text-xs">Docker Run</span>
                    <span className="text-[10px] text-white/50">Isolated</span>
                  </div>
                  <span className="text-white/30 font-bold">→</span>
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#10B981] font-bold block text-xs">Diff Capture</span>
                    <span className="text-[10px] text-white/50">State Delta</span>
                  </div>
                </div>
              </div>

              {/* Code Snippet */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#78716C] text-[11px]">Replay API Request:</span>
                  <button
                    onClick={() =>
                      handleCopy(
                        'replay',
                        'curl -X POST http://127.0.0.1:8000/api/replay \\\n  -H "Content-Type: application/json" \\\n  -d \'{"incident_id": "inc-001", "mode": "counterfactual"}\''
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#5A5553] hover:text-[#252122]"
                  >
                    {copiedSnippet === 'replay' ? (
                      <>
                        <Check className="w-3 h-3 text-[#10B981]" />
                        <span className="text-[#10B981]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-[#252122] p-3 rounded-2xl border border-white/10 font-mono text-[11px] text-[#F4F0EC]">
                  <code>POST /api/replay -d &#123;"incident_id": "inc-001", "mode": "counterfactual"&#125;</code>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
              <span className="text-xs text-[#78716C] font-sans">Total Replays: {systemStatus?.total_replays || 0}</span>
              <button
                onClick={() => navigate('/replay')}
                className="btn-dark text-xs py-1.5 px-3.5"
              >
                <span>Launch Replay Lab</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card 4: OpenTelemetry & Agent Frameworks */}
          <div className="bg-white rounded-3xl border border-black/[0.08] shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center text-[#10B981]">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#252122]">OpenTelemetry Ingest</h2>
                    <span className="text-xs text-[#78716C] font-mono">
                      CrewAI · LangChain · AutoGen · LlamaIndex
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20">
                  OTel Standard
                </span>
              </div>

              <p className="text-xs text-[#5A5553] leading-relaxed">
                Standardized agent telemetry collection. Collect parent-child spans, tool calls, model
                reasoning traces, and execution errors directly into RIFT's high-speed DAG pipeline.
              </p>

              {/* Architecture Diagram */}
              <div className="p-3.5 bg-[#252122] rounded-2xl border border-white/10 text-[#F4F0EC] font-mono text-[11px] space-y-2.5">
                <div className="flex items-center justify-between text-white/50 text-[10px] pb-1.5 border-b border-white/10">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                    TELEMETRY INGESTION
                  </span>
                  <span className="text-white/40">Low-Latency Async</span>
                </div>
                <div className="flex items-center justify-between gap-1.5 text-center pt-1">
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#FF6E00] font-bold block text-xs">Multi-Agent</span>
                    <span className="text-[10px] text-white/50">Frameworks</span>
                  </div>
                  <span className="text-white/30 font-bold">→</span>
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#7F52FF] font-bold block text-xs">OTLP HTTP</span>
                    <span className="text-[10px] text-white/50">JSON Exporter</span>
                  </div>
                  <span className="text-white/30 font-bold">→</span>
                  <div className="flex-1 p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <span className="text-[#10B981] font-bold block text-xs">DAG Engine</span>
                    <span className="text-[10px] text-white/50">Incident Flags</span>
                  </div>
                </div>
              </div>

              {/* Code Snippet */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#78716C] text-[11px]">Python Instrumentor:</span>
                  <button
                    onClick={() =>
                      handleCopy(
                        'otel',
                        'from rift.instrumentation import instrument_agent\n\ninstrument_agent(agent, endpoint="http://localhost:8000")'
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#5A5553] hover:text-[#252122]"
                  >
                    {copiedSnippet === 'otel' ? (
                      <>
                        <Check className="w-3 h-3 text-[#10B981]" />
                        <span className="text-[#10B981]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-[#252122] p-3 rounded-2xl border border-white/10 font-mono text-[11px] text-[#F4F0EC]">
                  <code>instrument_agent(agent, endpoint="http://localhost:8000")</code>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
              <span className="text-xs text-[#78716C] font-sans">
                Active Traces: {systemStatus?.total_traces || 0}
              </span>
              <button
                onClick={() => navigate('/traces')}
                className="btn-dark text-xs py-1.5 px-3.5"
              >
                <span>View Traces</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
