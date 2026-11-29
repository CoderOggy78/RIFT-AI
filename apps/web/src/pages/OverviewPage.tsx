// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { StatusBadge } from '../components/common/StatusBadge';
import { formatDateTime, formatDuration } from '../lib/utils';
import {
  GitFork,
  AlertOctagon,
  SearchCode,
  RotateCcw,
  Upload,
  ArrowRight,
  Play,
  RotateCw,
  Trash2,
  CheckCircle2,
  Layers,
  Terminal,
  ShieldCheck,
  Cpu,
  Compass,
  FileCode,
} from 'lucide-react';

export const OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { onOpenImport } = useOutletContext<{ onOpenImport: () => void }>();
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const { data: systemStatus, isLoading: isStatusLoading } = useQuery({
    queryKey: ['system-status'],
    queryFn: api.getSystemStatus,
    refetchInterval: 10000,
  });

  const { data: demoStatus } = useQuery({
    queryKey: ['demo-status'],
    queryFn: api.getSyntheticDemoStatus,
    refetchInterval: 10000,
  });

  const { data: traces, isLoading: isTracesLoading } = useQuery({
    queryKey: ['traces-overview'],
    queryFn: () => api.listTraces({ limit: 6 }),
    refetchInterval: 10000,
  });

  const loadDemoMutation = useMutation({
    mutationFn: api.loadSyntheticDemo,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['system-status'] });
      queryClient.invalidateQueries({ queryKey: ['traces'] });
      queryClient.invalidateQueries({ queryKey: ['traces-overview'] });
      queryClient.invalidateQueries({ queryKey: ['demo-status'] });
      setFeedbackMessage('Loaded demo incident: Accidental Source Deletion.');
      if (res.incident_id) {
        navigate(`/incidents/${res.incident_id}`);
      } else {
        navigate(`/investigations/${res.trace_id}`);
      }
    },
    onError: (err: any) => {
      setFeedbackMessage(`Demo error: ${err.message || 'Failed to load demo'}`);
    },
  });

  const resetDemoMutation = useMutation({
    mutationFn: api.resetSyntheticDemo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['system-status'] });
      queryClient.invalidateQueries({ queryKey: ['traces'] });
      queryClient.invalidateQueries({ queryKey: ['traces-overview'] });
      queryClient.invalidateQueries({ queryKey: ['demo-status'] });
      setFeedbackMessage('Synthetic demo reset successfully.');
    },
  });

  const totalTraces = systemStatus?.total_traces ?? 0;
  const totalIncidents = systemStatus?.total_incidents ?? 0;
  const totalInvestigations = systemStatus?.total_investigations ?? 0;
  const totalReplays = systemStatus?.total_replays ?? 0;

  return (
    <div className="w-full bg-[#F4F0EC] text-[#252122] min-h-screen">
      {/* =========================================================================
          HERO SECTION — Quiet, refined editorial style (KUG Pune reference)
      ========================================================================= */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-12 pb-16 max-w-7xl mx-auto">
        {/* Subtle pill eyebrow */}
        <div className="flex items-center justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-black/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span className="font-mono text-xs font-medium text-[#252122]">
              Local-first agent incident observability
            </span>
            <span className="text-black/20">•</span>
            <span className="text-[#78716C] font-mono text-xs">v0.1.0</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#252122] leading-[1.05]">
            Between what agents intend
            <br />
            and what they do
          </h1>
          <p className="text-base sm:text-lg text-[#5A5553] max-w-2xl mx-auto leading-relaxed">
            Forensic incident investigation for autonomous coding agents. Reconstruct execution DAGs,
            isolate destructive tool actions, and verify fixes in isolated sandboxes.
          </p>

          {/* Action Buttons */}
          <div className="pt-4 flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => loadDemoMutation.mutate()}
              disabled={loadDemoMutation.isPending}
              className="px-6 py-3 rounded-full bg-[#252122] text-[#F4F0EC] hover:bg-black font-medium text-sm transition-all hover:scale-[1.01] active:scale-[0.98] shadow-sm flex items-center gap-2 disabled:opacity-50"
            >
              {loadDemoMutation.isPending ? (
                <RotateCw className="w-4 h-4 animate-spin text-[#7F52FF]" />
              ) : (
                <Play className="w-4 h-4 text-[#7F52FF] fill-[#7F52FF]" />
              )}
              <span>Explore Demo Incident</span>
            </button>

            <button
              onClick={onOpenImport}
              className="px-6 py-3 rounded-full bg-white text-[#252122] hover:bg-[#EBE6E0] border border-black/[0.08] font-medium text-sm transition-all hover:scale-[1.01] active:scale-[0.98] shadow-xs flex items-center gap-2"
            >
              <Upload className="w-4 h-4 text-[#7F52FF]" />
              <span>Import Trace</span>
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
        {feedbackMessage && (
          <div className="max-w-xl mx-auto mt-6">
            <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white border border-black/[0.08] text-xs text-[#252122] shadow-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span className="font-medium">{feedbackMessage}</span>
              </div>
              <button
                onClick={() => setFeedbackMessage(null)}
                className="text-xs text-[#78716C] hover:text-[#252122] font-medium underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          KEY OPERATIONAL METRICS (Tabular Numbers, Warm Cards)
      ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Imported Traces */}
          <div className="p-5 bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5A5553]">Execution Traces</span>
              <div className="w-7 h-7 rounded-full bg-[#F4F0EC] text-[#252122] flex items-center justify-center">
                <GitFork className="w-3.5 h-3.5 text-[#7F52FF]" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-[#252122] font-display font-mono">
                {isStatusLoading ? '…' : totalTraces}
              </span>
              <span className="text-xs text-[#78716C] font-mono">recorded</span>
            </div>
            <p className="text-[11px] text-[#78716C] mt-1">Multi-step agent runs ingested</p>
          </div>

          {/* Detected Incidents */}
          <div className="p-5 bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5A5553]">Flagged Incidents</span>
              <div className="w-7 h-7 rounded-full bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center">
                <AlertOctagon className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-[#252122] font-display font-mono">
                {isStatusLoading ? '…' : totalIncidents}
              </span>
              <span className="text-xs text-[#DC2626] font-mono font-medium">breaches</span>
            </div>
            <p className="text-[11px] text-[#78716C] mt-1">Deterministic rule alerts</p>
          </div>

          {/* Investigations */}
          <div className="p-5 bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5A5553]">Investigations</span>
              <div className="w-7 h-7 rounded-full bg-[#7F52FF]/10 text-[#7F52FF] flex items-center justify-center">
                <SearchCode className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-[#252122] font-display font-mono">
                {isStatusLoading ? '…' : totalInvestigations}
              </span>
              <span className="text-xs text-[#7F52FF] font-mono font-medium">diagnosed</span>
            </div>
            <p className="text-[11px] text-[#78716C] mt-1">Gemma root-cause hypotheses</p>
          </div>

          {/* Sandbox Replays */}
          <div className="p-5 bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5A5553]">Sandbox Replays</span>
              <div className="w-7 h-7 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center">
                <RotateCcw className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-[#252122] font-display font-mono">
                {isStatusLoading ? '…' : totalReplays}
              </span>
              <span className="text-xs text-[#10B981] font-mono font-medium">verified</span>
            </div>
            <p className="text-[11px] text-[#78716C] mt-1">Counterfactual mutations</p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CORE SUBSYSTEMS — Bento Grid with Dark Contrast Card
      ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Large Contrast Card (Espresso #252122, KUG Pune Hero style) */}
          <div className="lg:col-span-7 bg-[#252122] text-[#F4F0EC] rounded-[28px] p-7 sm:p-9 flex flex-col justify-between border border-white/[0.08] shadow-lg relative overflow-hidden">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/[0.1] text-xs font-mono text-[#D4CFC9]">
                <Layers className="w-3.5 h-3.5 text-[#7F52FF]" />
                <span>EXECUTION GRAPH & DAG</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F0EC] leading-tight">
                Tri-Directional Execution Inspection
              </h2>
              <p className="text-sm text-[#D4CFC9] leading-relaxed max-w-xl">
                Reconstructs agent telemetry into an interactive Directed Acyclic Graph. Synchronizes
                the graphical DAG with a linear timeline and evidentiary payload inspector to pinpoint
                discrepancies between prompt intent and runtime execution.
              </p>
            </div>

            {/* In-Card Interactive Preview */}
            <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3 text-xs font-mono text-[#D4CFC9]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  <span>Deterministic Rules</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#7F52FF]" />
                  <span>Span Citing</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/investigations')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4F0EC] text-[#252122] hover:bg-white text-xs font-medium transition active:scale-[0.98]"
              >
                <span>Open DAG Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2 & 3: White Cards Stack */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Gemma 4 Forensics Card */}
            <div className="p-6 bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7F52FF]/10 text-[#7F52FF] text-xs font-mono font-medium">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>GOOGLE GEMMA 4</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#78716C]">Local Ollama</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#252122] tracking-tight">
                  Multi-Hypothesis Causal Forensics
                </h3>
                <p className="text-xs text-[#5A5553] leading-relaxed">
                  On-device reasoning synthesizes competing causal hypotheses for agent failures with
                  100% verified trace citations, zero hallucinations, and actionable remediation proposals.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-black/[0.06] flex items-center justify-between">
                <span className="text-xs font-mono text-[#78716C]">Zero data egress</span>
                <button
                  onClick={() => navigate('/settings')}
                  className="text-xs font-medium text-[#7F52FF] hover:text-[#6C3EF8] flex items-center gap-1"
                >
                  <span>Model Config</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* AST Code Impact Card */}
            <div className="p-6 bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] text-xs font-mono font-medium">
                    <Compass className="w-3.5 h-3.5" />
                    <span>GRAPHIFY AST</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#78716C]">Zero API Cost</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#252122] tracking-tight">
                  Blast Radius & Symbol Knowledge
                </h3>
                <p className="text-xs text-[#5A5553] leading-relaxed">
                  Calculates reverse dependencies and call hierarchy trees to measure the exact blast
                  radius when an agent mutates or deletes code files.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-black/[0.06] flex items-center justify-between">
                <span className="text-xs font-mono text-[#78716C]">1,478 nodes indexed</span>
                <button
                  onClick={() => navigate('/graphify')}
                  className="text-xs font-medium text-[#7F52FF] hover:text-[#6C3EF8] flex items-center gap-1"
                >
                  <span>Explore Graph</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          ACTIVE INCIDENTS & DEMO SCENARIO BANNER
      ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="p-6 sm:p-8 bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-l-[#7F52FF]">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#7F52FF]/10 text-[#7F52FF] uppercase tracking-wider">
                Active Benchmark Fixture
              </span>
              <span className="text-xs font-mono text-[#78716C]">accidental-deletion.json</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#252122]">
              Unsafe Source Deletion (<code className="text-[#7F52FF] font-mono bg-[#7F52FF]/10 px-1.5 py-0.5 rounded border border-[#7F52FF]/20">src/config.ts</code>)
            </h3>
            <p className="text-xs sm:text-sm text-[#5A5553] max-w-3xl leading-relaxed">
              An agent instructed to clean temporary files erroneously removed vital application source.
              RIFT detected the violation, generated Gemma causal hypotheses, and verified safe replay.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => loadDemoMutation.mutate()}
              disabled={loadDemoMutation.isPending}
              className="px-5 py-2.5 bg-[#252122] hover:bg-black text-[#F4F0EC] rounded-full text-xs font-medium transition shadow-xs inline-flex items-center gap-2 whitespace-nowrap active:scale-[0.98] disabled:opacity-50"
            >
              {loadDemoMutation.isPending ? (
                <RotateCw className="w-3.5 h-3.5 animate-spin text-[#7F52FF]" />
              ) : (
                <Play className="w-3.5 h-3.5 text-[#7F52FF] fill-[#7F52FF]" />
              )}
              <span>{demoStatus?.is_loaded ? 'Re-open Demo' : 'Launch Demo Incident'}</span>
            </button>

            {demoStatus?.is_loaded && (
              <button
                onClick={() => resetDemoMutation.mutate()}
                disabled={resetDemoMutation.isPending}
                className="p-2.5 rounded-full border border-black/[0.08] text-[#78716C] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition"
                title="Purge demo data"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          RECENT EXECUTION TELEMETRY TABLE
      ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
        <div className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="px-6 py-4 border-b border-black/[0.06] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#252122]">Recent Ingested Telemetry</h3>
              <p className="text-xs text-[#78716C] mt-0.5">Chronological record of execution traces</p>
            </div>
            {traces && traces.length > 0 && (
              <button
                onClick={() => navigate('/traces')}
                className="text-xs text-[#7F52FF] hover:text-[#6C3EF8] flex items-center gap-1 font-medium transition"
              >
                <span>View all traces</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {isTracesLoading ? (
            <div className="p-12 text-center text-xs text-[#78716C] font-mono">Loading telemetry…</div>
          ) : !traces || traces.length === 0 ? (
            <div className="p-16 text-center space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#F4F0EC] text-[#78716C] flex items-center justify-center mx-auto">
                <GitFork className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-[#252122]">No traces yet</h4>
                <p className="text-xs text-[#5A5553] max-w-sm mx-auto">
                  Import an OpenTelemetry trace or run the synthetic demo to begin.
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button onClick={onOpenImport} className="btn-primary">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import Trace</span>
                </button>
                <button
                  onClick={() => loadDemoMutation.mutate()}
                  disabled={loadDemoMutation.isPending}
                  className="btn-secondary"
                >
                  <Play className="w-3.5 h-3.5 text-[#7F52FF]" />
                  <span>Launch Demo</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-black/[0.06] bg-[#F4F0EC]/60 text-[11px] font-mono text-[#78716C] uppercase tracking-wider">
                    <th className="py-3 px-6">Trace ID</th>
                    <th className="py-3 px-4">Agent & Project</th>
                    <th className="py-3 px-4">Started</th>
                    <th className="py-3 px-4">Duration</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Incidents</th>
                    <th className="py-3 px-6 text-right">Inspect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.04] text-xs">
                  {traces.map((trace) => (
                    <tr
                      key={trace.id}
                      onClick={() => navigate(`/investigations/${trace.id}`)}
                      className="hover:bg-[#F4F0EC]/50 cursor-pointer transition group"
                    >
                      <td className="py-3.5 px-6 font-mono text-[#7F52FF] font-medium">
                        <div className="flex items-center gap-2">
                          <span>{trace.id}</span>
                          {trace.id === 'trace-accidental-deletion-001' && (
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-[#7F52FF]/10 text-[#7F52FF] border border-[#7F52FF]/20">
                              DEMO
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#252122]">{trace.agent_name}</div>
                        <div className="text-[11px] text-[#78716C]">{trace.project_name}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#78716C] text-[11px]">
                        {formatDateTime(trace.started_at)}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#78716C] text-[11px]">
                        {formatDuration(trace.duration_ms)}
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusBadge status={trace.status} size="sm" />
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        {trace.incident_count && trace.incident_count > 0 ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] text-[11px] font-medium">
                            {trace.incident_count} detected
                          </span>
                        ) : (
                          <span className="text-[#78716C] text-[11px]">0</span>
                        )}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <span className="text-xs font-medium text-[#7F52FF] group-hover:underline inline-flex items-center gap-1">
                          Inspect
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
