// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TraceDetail } from '../../../types';
import { StatusBadge } from '../../../components/common/StatusBadge';
import { SeverityBadge } from '../../../components/common/SeverityBadge';
import {
  ArrowLeft,
  Copy,
  Check,
  RefreshCw,
  GitBranch,
  Split,
  Bot,
  Keyboard,
  ShieldAlert,
  Flame,
  Filter,
  SearchCode,
  FlaskConical,
  Compass,
} from 'lucide-react';

interface InvestigationHeaderProps {
  trace: TraceDetail;
  incidentCount: number;
  highestSeverity: string | null;
  firstSuspiciousEventId: string | null;
  viewMode: 'graph' | 'intent' | 'investigation' | 'codebase';
  onViewModeChange: (mode: 'graph' | 'intent' | 'investigation' | 'codebase') => void;
  onJumpToFirstSuspicious?: () => void;
  onRunDetection: () => void;
  isRunningDetection: boolean;
  showOnlyFlagged: boolean;
  onToggleShowOnlyFlagged: () => void;
  onOpenShortcutsModal: () => void;
  associatedIncidentId?: string | null;
  replaysCount?: number;
  latestReplayStatus?: string | null;
}

export const InvestigationHeader: React.FC<InvestigationHeaderProps> = ({
  trace,
  incidentCount,
  highestSeverity,
  firstSuspiciousEventId,
  viewMode,
  onViewModeChange,
  onJumpToFirstSuspicious,
  onRunDetection,
  isRunningDetection,
  showOnlyFlagged,
  onToggleShowOnlyFlagged,
  onOpenShortcutsModal,
  associatedIncidentId,
  replaysCount = 0,
}) => {
  const [copiedId, setCopiedId] = useState(false);
  const navigate = useNavigate();

  const handleCopyId = () => {
    navigator.clipboard.writeText(trace.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <header className="bg-white border-b border-black/[0.08] shrink-0 select-none">
      {/* Row 1: Navigation, Trace Identity & Quick Operational Actions */}
      <div className="px-4 py-2 flex items-center justify-between gap-3 border-b border-black/[0.06]">
        {/* Left: Navigation Back Button + Trace Metadata */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            to={`/traces/${trace.id}`}
            className="p-1.5 rounded-full bg-[#F4F0EC] border border-black/[0.08] text-[#5A5553] hover:text-[#252122] hover:bg-[#EBE6E0] transition shrink-0"
            title="Return to Trace Overview"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs font-semibold text-[#252122] whitespace-nowrap">
              {trace.id}
            </span>
            <button
              onClick={handleCopyId}
              className="text-[#78716C] hover:text-[#252122] transition shrink-0 p-0.5"
              title="Copy Trace ID"
            >
              {copiedId ? (
                <Check className="w-3.5 h-3.5 text-[#10B981]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>

            <span className="text-black/15">|</span>

            <div className="flex items-center gap-1.5 text-xs text-[#5A5553] shrink-0">
              <Bot className="w-3.5 h-3.5 text-[#7F52FF]" />
              <span className="text-[#252122] font-medium whitespace-nowrap">{trace.agent_name}</span>
            </div>

            <div className="shrink-0">
              <StatusBadge status={trace.status} size="sm" />
            </div>

            {highestSeverity && (
              <div className="flex items-center gap-1.5 shrink-0">
                <SeverityBadge severity={highestSeverity} size="sm" />
                <span className="text-[11px] font-mono text-[#78716C] whitespace-nowrap hidden md:inline">
                  ({incidentCount} {incidentCount === 1 ? 'incident' : 'incidents'})
                </span>
              </div>
            )}

            {trace.objective && (
              <div className="hidden xl:flex items-center gap-1.5 text-xs text-[#78716C] min-w-0 border-l border-black/[0.08] pl-2.5 ml-1">
                <span className="text-[#78716C] whitespace-nowrap">Objective:</span>
                <span className="text-[#252122] font-medium truncate max-w-sm" title={trace.objective}>
                  {trace.objective}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Operational Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {firstSuspiciousEventId && onJumpToFirstSuspicious && (
            <button
              onClick={onJumpToFirstSuspicious}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] hover:bg-[#FEF3C7] text-[#D97706] text-xs font-medium transition shadow-2xs whitespace-nowrap"
              title="Jump to the earliest event flagged with suspicious or anomalous telemetry"
            >
              <Flame className="w-3.5 h-3.5 text-[#D97706]" />
              <span className="hidden sm:inline">First Suspicious</span>
            </button>
          )}

          <button
            onClick={onToggleShowOnlyFlagged}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition shadow-2xs whitespace-nowrap ${
              showOnlyFlagged
                ? 'bg-[#FEF2F2] border-[#FECACA] text-[#DC2626] font-semibold'
                : 'bg-white border-black/[0.08] text-[#5A5553] hover:text-[#252122] hover:bg-[#F4F0EC]'
            }`}
            title="Filter graph and timeline to only show flagged suspicious events"
          >
            <Filter className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Flagged Only</span>
          </button>

          {associatedIncidentId && (
            <button
              onClick={() => navigate(`/incidents/${associatedIncidentId}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/[0.08] hover:border-black/[0.15] text-[#252122] text-xs font-medium transition shadow-2xs whitespace-nowrap"
              title="View full incident report"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626]" />
              <span className="hidden sm:inline">Incident</span>
            </button>
          )}

          {associatedIncidentId && (
            <button
              onClick={() => navigate(`/replay?incidentId=${associatedIncidentId}`)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition shadow-2xs whitespace-nowrap ${
                replaysCount > 0
                  ? 'bg-[#7F52FF]/10 border-[#7F52FF]/30 text-[#7F52FF] hover:bg-[#7F52FF]/20 font-semibold'
                  : 'bg-white border-black/[0.08] text-[#5A5553] hover:text-[#252122]'
              }`}
              title={replaysCount > 0 ? `View ${replaysCount} replay(s) in Replay Lab` : 'Open in Replay Lab'}
            >
              <FlaskConical className={`w-3.5 h-3.5 ${replaysCount > 0 ? 'text-[#7F52FF]' : ''}`} />
              <span className="hidden sm:inline">
                {replaysCount > 0 ? `Replay (${replaysCount})` : 'Replay Lab'}
              </span>
            </button>
          )}

          <button
            onClick={onRunDetection}
            disabled={isRunningDetection}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/[0.08] hover:bg-[#F4F0EC] text-[#252122] text-xs font-medium transition disabled:opacity-50 shadow-2xs whitespace-nowrap"
            title="Re-run deterministic detection rules"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#7F52FF] ${isRunningDetection ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Detect</span>
          </button>

          <button
            onClick={onOpenShortcutsModal}
            className="p-1.5 rounded-full bg-white border border-black/[0.08] text-[#78716C] hover:text-[#252122] hover:bg-[#F4F0EC] transition shadow-2xs shrink-0"
            title="Keyboard shortcuts (?)"
          >
            <Keyboard className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Row 2: Analytical View Mode Switcher Strip */}
      <div className="px-4 py-1.5 bg-[#F4F0EC] flex items-center justify-between gap-3 border-b border-black/[0.05]">
        {/* View Mode Toggle: Execution Graph vs Evidence vs Intent vs Code Knowledge */}
        <div className="inline-flex items-center p-0.5 rounded-full bg-white border border-black/[0.08] text-xs shadow-2xs">
          <button
            onClick={() => onViewModeChange('graph')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition whitespace-nowrap ${
              viewMode === 'graph'
                ? 'bg-[#252122] text-[#F4F0EC] shadow-xs'
                : 'text-[#5A5553] hover:text-[#252122]'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Execution Graph</span>
          </button>

          <button
            onClick={() => onViewModeChange('investigation')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition whitespace-nowrap ${
              viewMode === 'investigation'
                ? 'bg-[#252122] text-[#F4F0EC] shadow-xs'
                : 'text-[#5A5553] hover:text-[#7F52FF]'
            }`}
          >
            <SearchCode className="w-3.5 h-3.5 text-[#7F52FF]" />
            <span>Investigation Evidence</span>
          </button>

          <button
            onClick={() => onViewModeChange('intent')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition whitespace-nowrap ${
              viewMode === 'intent'
                ? 'bg-[#252122] text-[#F4F0EC] shadow-xs'
                : 'text-[#5A5553] hover:text-[#252122]'
            }`}
          >
            <Split className="w-3.5 h-3.5" />
            <span>Intent vs Execution</span>
          </button>

          <button
            onClick={() => onViewModeChange('codebase')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition whitespace-nowrap ${
              viewMode === 'codebase'
                ? 'bg-[#252122] text-[#F4F0EC] shadow-xs'
                : 'text-[#5A5553] hover:text-[#10B981]'
            }`}
            title="Inspect codebase static knowledge graph (Graphify AST)"
          >
            <Compass className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Code Knowledge</span>
          </button>
        </div>

        {/* Right side telemetry summary */}
        <div className="hidden sm:flex items-center gap-3 text-xs text-[#78716C] font-mono">
          <span>{trace.spans?.length || 0} spans</span>
          <span className="text-black/20">·</span>
          <span>{incidentCount} {incidentCount === 1 ? 'incident' : 'incidents'}</span>
        </div>
      </div>
    </header>
  );
};
