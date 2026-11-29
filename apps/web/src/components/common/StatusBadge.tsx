// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React from 'react';
import { cn } from '../../lib/utils';
import { CheckCircle2, AlertTriangle, XCircle, Clock, Disc } from 'lucide-react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showIcon = true,
}) => {
  const normalized = (status || '').toLowerCase();

  let colorClasses = 'bg-[#F4F0EC] text-[#5A5553] border-black/[0.08]';
  let icon = <Disc className="w-3.5 h-3.5 text-[#78716C]" />;
  let label = status;

  if (normalized === 'success' || normalized === 'completed' || normalized === 'healthy') {
    colorClasses = 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]';
    icon = <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />;
    label = normalized === 'healthy' ? 'Healthy' : 'Success';
  } else if (normalized === 'error' || normalized === 'failed' || normalized === 'failure') {
    colorClasses = 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]';
    icon = <XCircle className="w-3.5 h-3.5 text-[#DC2626]" />;
    label = 'Failed';
  } else if (normalized === 'running' || normalized === 'pending') {
    colorClasses = 'bg-[#7F52FF]/10 text-[#7F52FF] border-[#7F52FF]/25';
    icon = <Clock className="w-3.5 h-3.5 text-[#7F52FF] animate-spin" />;
    label = normalized === 'running' ? 'Running' : 'Pending';
  } else if (normalized === 'warning') {
    colorClasses = 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]';
    icon = <AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />;
    label = 'Warning';
  }

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full border font-mono select-none shadow-2xs',
        colorClasses,
        sizeClasses
      )}
    >
      {showIcon && icon}
      <span>{label}</span>
    </span>
  );
};
