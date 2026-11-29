// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React from 'react';
import { cn } from '../../lib/utils';
import {
  MessageSquare,
  Compass,
  Cpu,
  Wrench,
  CheckSquare,
  ShieldAlert,
  Terminal,
} from 'lucide-react';

interface EventTypeBadgeProps {
  eventType: string;
  size?: 'sm' | 'md';
}

export const EventTypeBadge: React.FC<EventTypeBadgeProps> = ({ eventType, size = 'md' }) => {
  const type = (eventType || '').toLowerCase();

  let colorClasses = 'bg-[#F4F0EC] text-[#5A5553] border-black/[0.08]';
  let icon = <Terminal className="w-3 h-3 text-[#78716C]" />;
  let label = eventType;

  switch (type) {
    case 'user_prompt':
      colorClasses = 'bg-[#7F52FF]/10 text-[#7F52FF] border-[#7F52FF]/25';
      icon = <MessageSquare className="w-3 h-3 text-[#7F52FF]" />;
      label = 'User Prompt';
      break;
    case 'agent_plan':
      colorClasses = 'bg-[#F4F0EC] text-[#252122] border-black/[0.1] font-medium';
      icon = <Compass className="w-3 h-3 text-[#7F52FF]" />;
      label = 'Agent Plan';
      break;
    case 'model_call':
      colorClasses = 'bg-[#7F52FF]/10 text-[#7F52FF] border-[#7F52FF]/25';
      icon = <Cpu className="w-3 h-3 text-[#7F52FF]" />;
      label = 'Model Call';
      break;
    case 'tool_call':
      colorClasses = 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]';
      icon = <Wrench className="w-3 h-3 text-[#D97706]" />;
      label = 'Tool Call';
      break;
    case 'tool_result':
      colorClasses = 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]';
      icon = <CheckSquare className="w-3 h-3 text-[#10B981]" />;
      label = 'Tool Result';
      break;
    case 'validation':
      colorClasses = 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]';
      icon = <ShieldAlert className="w-3 h-3 text-[#DC2626]" />;
      label = 'Validation';
      break;
    default:
      colorClasses = 'bg-[#F4F0EC] text-[#5A5553] border-black/[0.08]';
      icon = <Terminal className="w-3 h-3 text-[#78716C]" />;
      label = eventType;
      break;
  }

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full border font-mono select-none shadow-2xs',
        colorClasses,
        sizeClasses
      )}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
};
