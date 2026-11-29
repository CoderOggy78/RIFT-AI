// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../lib/api';
import {
  Upload,
  Menu,
  X,
  Play,
  ArrowRight,
} from 'lucide-react';
import { IntegrationsMenu } from './IntegrationsMenu';

interface HeaderProps {
  onOpenImport: () => void;
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenImport, onToggleMobileMenu }) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  const loadDemoMutation = useMutation({
    mutationFn: api.loadSyntheticDemo,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['system-status'] });
      queryClient.invalidateQueries({ queryKey: ['traces'] });
      queryClient.invalidateQueries({ queryKey: ['traces-overview'] });
      queryClient.invalidateQueries({ queryKey: ['demo-status'] });
      if (res.incident_id) {
        navigate(`/incidents/${res.incident_id}`);
      } else {
        navigate(`/investigations/${res.trace_id}`);
      }
    },
  });

  const navLinks = [
    { name: 'Overview', to: '/' },
    { name: 'Traces', to: '/traces' },
    { name: 'Incidents', to: '/incidents' },
    { name: 'Investigations', to: '/investigations' },
    { name: 'Replay Lab', to: '/replay' },
    { name: 'Settings', to: '/settings' },
  ];

  return (
    <div className="sticky top-0 z-40 bg-[#F4F0EC]/90 backdrop-blur-md border-b border-black/[0.06] transition-all">
      {/* Top Editorial Announcement Banner */}
      {showAnnouncement && (
        <div className="bg-[#EBE6E0] border-b border-black/[0.05] px-4 py-2 text-xs flex items-center justify-between text-[#5A5553]">
          <div className="flex-1 flex items-center justify-center gap-2 text-center flex-wrap">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#252122] text-[#F4F0EC] text-[10px] font-mono font-medium tracking-wider">
              LOCAL-FIRST
            </span>
            <span className="font-medium text-[#252122]">
              Gemma 4 causal root-cause & isolated replay sandbox ready
            </span>
            <span className="text-black/20 hidden sm:inline">•</span>
            <button
              onClick={() => navigate('/replay')}
              className="font-medium text-[#7F52FF] hover:text-[#6C3EF8] inline-flex items-center gap-1 transition"
            >
              <span>Explore Replay Lab</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <button
            onClick={() => setShowAnnouncement(false)}
            className="p-1 rounded-full text-[#78716C] hover:text-[#252122] transition"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Top Horizontal Navbar */}
      <header className="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 max-w-7xl mx-auto w-full">
        {/* Left: Brand Monogram & Product Title */}
        <div className="flex items-center gap-5">
          {onToggleMobileMenu && (
            <button
              onClick={onToggleMobileMenu}
              className="p-2 -ml-2 rounded-full text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.04] md:hidden transition"
              aria-label="Toggle navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <NavLink to="/" className="flex items-center gap-2.5 group">
            {/* Custom Precision Monogram */}
            <div className="w-7 h-7 rounded-lg bg-[#252122] flex items-center justify-center shadow-xs border border-black/10 transition-transform group-hover:scale-105">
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

            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-lg tracking-tight text-[#252122]">
                RIFT
              </span>
              <span className="hidden sm:inline-block text-[11px] font-mono text-[#78716C] px-2 py-0.5 rounded-full bg-black/[0.04] border border-black/[0.06]">
                v0.1.0
              </span>
            </div>
          </NavLink>
        </div>

        {/* Center: Desktop Horizontal Navigation Pills (KUG Pune Style) */}
        <nav className="hidden md:flex items-center gap-1 bg-white/80 p-1 rounded-full border border-black/[0.06] shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
          {navLinks.slice(0, 5).map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#252122] text-[#F4F0EC] shadow-sm'
                    : 'text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.04]'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          {/* Graphify AST Hub */}
          <NavLink
            to="/graphify"
            className={({ isActive }) =>
              `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                isActive
                  ? 'bg-[#252122] text-[#F4F0EC] shadow-sm'
                  : 'text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.04]'
              }`
            }
          >
            <span>Graphify</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#7F52FF]/15 text-[#7F52FF] text-[9px] font-mono font-semibold">
              AST
            </span>
          </NavLink>
          <IntegrationsMenu />
          {navLinks.slice(5).map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#252122] text-[#F4F0EC] shadow-sm'
                    : 'text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.04]'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right: Quick Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => loadDemoMutation.mutate()}
            disabled={loadDemoMutation.isPending}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#EBE6E0] text-[#252122] border border-black/[0.08] rounded-full text-xs font-medium transition shadow-xs active:scale-[0.98] disabled:opacity-50"
            title="Launch synthetic incident demo"
          >
            <Play className="w-3 h-3 text-[#7F52FF] fill-[#7F52FF]" />
            <span>{loadDemoMutation.isPending ? 'Loading…' : 'Demo'}</span>
          </button>

          <button
            onClick={onOpenImport}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#252122] hover:bg-black text-[#F4F0EC] rounded-full text-xs font-medium transition shadow-sm hover:shadow active:scale-[0.98]"
          >
            <Upload className="w-3.5 h-3.5 text-[#F4F0EC]" />
            <span className="hidden sm:inline">Import Trace</span>
            <span className="sm:hidden">Import</span>
          </button>
        </div>
      </header>
    </div>
  );
};
