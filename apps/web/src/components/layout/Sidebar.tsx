// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import {
  LayoutDashboard,
  GitFork,
  AlertOctagon,
  SearchCode,
  RotateCcw,
  Settings,
  Cpu,
  Layers,
  Compass,
  X,
} from 'lucide-react';

interface SidebarProps {
  onOpenImport: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { data: modelStatus } = useQuery({
    queryKey: ['model-status'],
    queryFn: api.getModelStatus,
    refetchInterval: 15000,
  });

  interface NavItem {
    name: string;
    to: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }

  const navItems: NavItem[] = [
    { name: 'Overview', to: '/', icon: LayoutDashboard },
    { name: 'Traces', to: '/traces', icon: GitFork },
    { name: 'Incidents', to: '/incidents', icon: AlertOctagon },
    { name: 'Investigations', to: '/investigations', icon: SearchCode },
    { name: 'Replay Lab', to: '/replay', icon: RotateCcw },
    { name: 'Graphify', to: '/graphify', icon: Compass, badge: 'AST' },
    { name: 'Integrations', to: '/integrations', icon: Layers },
    { name: 'Settings', to: '/settings', icon: Settings },
  ];

  const content = (
    <div className="flex flex-col justify-between h-full w-64 bg-white select-none border-r border-black/[0.08]">
      {/* Brand Header */}
      <div>
        <div className="p-4 border-b border-black/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#252122] flex items-center justify-center shadow-xs border border-black/10 shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M5 4H10V20H5V4Z" fill="#F4F0EC" />
                <path d="M10 4H16C18.2 4 19.5 5.5 19.5 7.5C19.5 9.5 18.2 11 16 11H10V4Z" fill="#7F52FF" />
                <path d="M11 11L19 20H14L8.5 13.5L11 11Z" fill="#F4F0EC" />
              </svg>
            </div>
            <div>
              <span className="font-display font-bold text-base text-[#252122] leading-tight block">
                RIFT
              </span>
              <span className="block text-[9px] font-mono text-[#78716C] font-medium tracking-wider leading-none mt-0.5 uppercase">
                AI Observability
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F4F0EC] text-[#5A5553] border border-black/[0.06]">
              v0.1.0
            </span>
            {onClose && (
              <button
                onClick={onClose}
                className="p-1 text-[#78716C] hover:text-[#252122] md:hidden rounded-full hover:bg-black/[0.04] transition"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Tagline */}
        <div className="px-4 py-2.5 bg-[#F4F0EC]/60 border-b border-black/[0.05]">
          <p className="text-[11px] text-[#5A5553] font-sans leading-snug">
            Between what agents intend and what they do.
          </p>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              onClick={() => onClose?.()}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#252122] text-[#F4F0EC] shadow-sm font-semibold'
                    : 'text-[#5A5553] hover:text-[#252122] hover:bg-[#F4F0EC]'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="text-[9px] font-mono font-semibold px-1.5 py-0.2 rounded-full bg-[#7F52FF]/20 text-[#7F52FF]">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer System Status */}
      <div className="p-4 border-t border-black/[0.06] bg-[#F4F0EC]/40">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-[#5A5553] flex items-center gap-1.5 font-medium">
            <Cpu className="w-3.5 h-3.5 text-[#7F52FF]" />
            <span>AI Engine</span>
          </span>
          <span className="font-mono text-[11px] text-[#252122] font-medium">
            {modelStatus?.configured_model || 'Gemma'}
          </span>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 text-xs">
          <span
            className={`w-2 h-2 rounded-full ${
              modelStatus?.status === 'connected'
                ? 'bg-[#10B981]'
                : modelStatus?.status === 'model_missing'
                ? 'bg-[#FF6E00]'
                : 'bg-rose-500'
            }`}
          />
          <span className="text-[11px] text-[#78716C] capitalize">
            {modelStatus?.status ? modelStatus.status.replace('_', ' ') : 'Ready'}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-xs transition-opacity"
            onClick={onClose}
          />
          <div className="relative z-10 shadow-xl h-full">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
