// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { formatDuration } from '../../../lib/utils';
import {
  Terminal,
  CheckCircle2,
  XCircle,
  Brain,
  MessageSquare,
  Cpu,
  Layers,
  Wrench,
} from 'lucide-react';

export interface GraphNodeProps {
  id: string;
  data: {
    id: string;
    label: string;
    event_type: string;
    status: string;
    duration_ms?: number | null;
    tool_name?: string | null;
    is_suspicious: boolean;
    severity?: string | null;
    rule_ids: string[];
    is_first_suspicious: boolean;
    isSelected?: boolean;
    isDimmed?: boolean;
    onSelect?: (id: string) => void;
  };
}

const getEventIcon = (type: string) => {
  const norm = (type || '').toLowerCase();
  switch (norm) {
    case 'user_prompt':
      return <MessageSquare className="w-3.5 h-3.5 text-[#7F52FF]" />;
    case 'agent_plan':
      return <Brain className="w-3.5 h-3.5 text-[#252122]" />;
    case 'model_call':
      return <Cpu className="w-3.5 h-3.5 text-[#7F52FF]" />;
    case 'tool_call':
      return <Wrench className="w-3.5 h-3.5 text-[#D97706]" />;
    case 'tool_result':
      return <Terminal className="w-3.5 h-3.5 text-[#5A5553]" />;
    case 'validation':
      return <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />;
    case 'error':
      return <XCircle className="w-3.5 h-3.5 text-[#DC2626]" />;
    default:
      return <Layers className="w-3.5 h-3.5 text-[#78716C]" />;
  }
};

export const GraphNode: React.FC<GraphNodeProps> = memo(({ id, data }) => {
  const isSelected = !!data.isSelected;
  const isDimmed = !!data.isDimmed;
  const isError = data.status === 'error';

  let borderClasses = 'border-black/[0.08] hover:border-black/[0.15]';
  let bgClasses = 'bg-white';

  if (isSelected) {
    borderClasses = 'border-[#7F52FF] ring-2 ring-[#7F52FF]/25 shadow-md';
    bgClasses = 'bg-[#7F52FF]/5';
  } else if (data.is_first_suspicious) {
    borderClasses = 'border-[#D97706] ring-2 ring-[#D97706]/20';
    bgClasses = 'bg-[#FFFBEB]';
  } else if (data.is_suspicious) {
    borderClasses = 'border-[#FECACA] hover:border-[#DC2626]';
    bgClasses = 'bg-[#FEF2F2]';
  } else if (isError) {
    borderClasses = 'border-[#FECACA] hover:border-[#DC2626]';
    bgClasses = 'bg-[#FEF2F2]';
  }

  return (
    <div
      onClick={() => data.onSelect && data.onSelect(id)}
      className={`relative w-[250px] rounded-2xl border p-3.5 select-none transition-all duration-150 cursor-pointer shadow-xs ${borderClasses} ${bgClasses} ${
        isDimmed ? 'opacity-30 grayscale' : 'opacity-100'
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2.5 h-2.5 bg-[#7F52FF] border-2 border-white"
      />

      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-1 mb-1.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="p-1 rounded-md bg-[#F4F0EC] border border-black/[0.06] flex-shrink-0">
            {getEventIcon(data.event_type)}
          </div>
          <span className="text-[10px] font-mono text-[#5A5553] uppercase tracking-wider truncate">
            {data.event_type}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          {data.duration_ms !== null && data.duration_ms !== undefined && (
            <span className="text-[10px] font-mono text-[#78716C]">
              {formatDuration(data.duration_ms)}
            </span>
          )}
          <span
            className={`w-2 h-2 rounded-full ${
              data.status === 'success'
                ? 'bg-[#10B981]'
                : data.status === 'error'
                ? 'bg-[#DC2626]'
                : 'bg-[#D97706]'
            }`}
          />
        </div>
      </div>

      {/* Node Title & Tool */}
      <div className="space-y-1 mb-2">
        <h4 className="text-xs font-semibold text-[#252122] truncate" title={data.label}>
          {data.label}
        </h4>

        {data.tool_name && (
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] truncate">
              {data.tool_name}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Indicators */}
      <div className="flex items-center justify-between text-[10px] font-mono border-t border-black/[0.05] pt-1.5">
        <span className="text-[#78716C] truncate">{data.id}</span>

        <div className="flex items-center gap-1">
          {data.is_first_suspicious && (
            <span className="px-2 py-0.5 rounded-full bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] font-semibold">
              First Suspicious
            </span>
          )}

          {!data.is_first_suspicious && data.rule_ids && data.rule_ids.length > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] font-semibold">
              {data.rule_ids[0]}
            </span>
          )}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-2.5 h-2.5 bg-[#7F52FF] border-2 border-white"
      />
    </div>
  );
});

GraphNode.displayName = 'GraphNode';
