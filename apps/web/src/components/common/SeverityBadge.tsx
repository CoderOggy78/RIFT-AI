// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React from 'react';
import { cn } from '../../lib/utils';
import { AlertOctagon, AlertTriangle, AlertCircle, Info, ShieldAlert } from 'lucide-react';

interface SeverityBadgeProps {
  severity: string;
  size?: 'sm' | 'md';
  showIcon?: boolean;
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({
  severity,
  size = 'md',
  showIcon = true,
}) => {
  const norm = (severity || '').toLowerCase();

  let colorClasses = 'bg-[#F4F0EC] text-[#5A5553] border-black/[0.08]';
  let icon = <Info className="w-3.5 h-3.5 text-[#78716C]" />;
  let label = severity || 'Unknown';

  if (norm === 'critical') {
    colorClasses = 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA] font-medium';
    icon = <AlertOctagon className="w-3.5 h-3.5 text-[#DC2626]" />;
    label = 'Critical';
  } else if (norm === 'high') {
    colorClasses = 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A] font-medium';
    icon = <AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />;
    label = 'High';
  } else if (norm === 'medium') {
    colorClasses = 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]';
    icon = <AlertCircle className="w-3.5 h-3.5 text-[#B45309]" />;
    label = 'Medium';
  } else if (norm === 'low') {
    colorClasses = 'bg-[#F0FDF4] text-[#16A34A] border-[#BBF7D0]';
    icon = <ShieldAlert className="w-3.5 h-3.5 text-[#16A34A]" />;
    label = 'Low';
  } else if (norm === 'informational' || norm === 'info') {
    colorClasses = 'bg-[#F4F0EC] text-[#5A5553] border-black/[0.08]';
    icon = <Info className="w-3.5 h-3.5 text-[#78716C]" />;
    label = 'Informational';
  }

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-mono select-none transition-colors shadow-2xs',
        colorClasses,
        sizeClasses
      )}
    >
      {showIcon && icon}
      <span>{label}</span>
    </span>
  );
};
