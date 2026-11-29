// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { SeverityBadge } from '../components/common/SeverityBadge';
import { formatDateTime } from '../lib/utils';
import {
  AlertOctagon,
  Search,
  Filter,
  RefreshCw,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  Clock,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  GitFork,
} from 'lucide-react';

export const IncidentsPage: React.FC = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(0);
  const pageSize = 15;

  const [sortField, setSortField] = useState<'created_at' | 'severity' | 'detection_count'>('created_at');
  const [sortAsc, setSortAsc] = useState(false);

  // Fetch summary metrics
  const { data: summary, isLoading: isSummaryLoading, refetch: refetchSummary } = useQuery({
    queryKey: ['detection-summary'],
    queryFn: api.getDetectionSummary,
    refetchInterval: 15000,
  });

  // Fetch incidents list
  const {
    data: incidents = [],
    isLoading: isIncidentsLoading,
    isError,
    error,
    refetch: refetchIncidents,
    isFetching,
  } = useQuery({
    queryKey: ['incidents', severityFilter, statusFilter, search, page],
    queryFn: () =>
      api.listIncidents({
        severity: severityFilter,
        status: statusFilter,
        search,
        offset: page * pageSize,
        limit: pageSize,
      }),
    refetchInterval: 15000,
  });

  const totalCount = summary?.total_incidents || incidents.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const sortedIncidents = React.useMemo(() => {
    return [...incidents].sort((a, b) => {
      let valA: any = a[sortField];
      let valB: any = b[sortField];

      if (sortField === 'created_at') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      } else if (sortField === 'severity') {
        const order: Record<string, number> = {
          Critical: 5,
          High: 4,
          Medium: 3,
          Low: 2,
          Informational: 1,
        };
        valA = order[valA] || 0;
        valB = order[valB] || 0;
      } else {
        valA = valA ?? 0;
        valB = valB ?? 0;
      }

      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [incidents, sortField, sortAsc]);

  const toggleSort = (field: 'created_at' | 'severity' | 'detection_count') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const refreshAll = () => {
    refetchSummary();
    refetchIncidents();
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#252122]">
              Incident Management
            </h1>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#7F52FF]/10 text-[#7F52FF] border border-[#7F52FF]/20 font-medium">
              Rule-Based Engine
            </span>
          </div>
          <p className="text-xs text-[#5A5553] mt-1">
            Safety violations, unauthorized deletions, and intent discrepancies detected across agent executions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={refreshAll}
            disabled={isFetching}
            className="btn-secondary text-xs"
            title="Refresh incidents"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#7F52FF] ${isFetching ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
        <div className="p-4 bg-white rounded-2xl border border-black/[0.07] shadow-xs">
          <div className="text-[11px] font-medium text-[#78716C] uppercase tracking-wider">
            Total Incidents
          </div>
          <div className="text-2xl font-mono font-bold text-[#252122] mt-1">
            {isSummaryLoading ? '—' : summary?.total_incidents ?? 0}
          </div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-[#FECACA] shadow-xs">
          <div className="text-[11px] font-semibold text-[#DC2626] uppercase tracking-wider flex items-center gap-1">
            <AlertOctagon className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>Critical</span>
          </div>
          <div className="text-2xl font-mono font-bold text-[#DC2626] mt-1">
            {isSummaryLoading ? '—' : summary?.critical_incidents ?? 0}
          </div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-[#FDE68A] shadow-xs">
          <div className="text-[11px] font-semibold text-[#D97706] uppercase tracking-wider flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-[#D97706]" />
            <span>High</span>
          </div>
          <div className="text-2xl font-mono font-bold text-[#D97706] mt-1">
            {isSummaryLoading ? '—' : summary?.high_incidents ?? 0}
          </div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-black/[0.07] shadow-xs">
          <div className="text-[11px] font-medium text-[#5A5553] uppercase tracking-wider flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Open</span>
          </div>
          <div className="text-2xl font-mono font-bold text-[#D97706] mt-1">
            {isSummaryLoading ? '—' : summary?.open_incidents ?? 0}
          </div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-black/[0.07] shadow-xs">
          <div className="text-[11px] font-medium text-[#5A5553] uppercase tracking-wider flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Resolved</span>
          </div>
          <div className="text-2xl font-mono font-bold text-[#10B981] mt-1">
            {isSummaryLoading ? '—' : summary?.resolved_incidents ?? 0}
          </div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-black/[0.07] shadow-xs">
          <div className="text-[11px] font-medium text-[#5A5553] uppercase tracking-wider flex items-center gap-1">
            <GitFork className="w-3.5 h-3.5 text-[#7F52FF]" />
            <span>Traces Hit</span>
          </div>
          <div className="text-2xl font-mono font-bold text-[#7F52FF] mt-1">
            {isSummaryLoading ? '—' : summary?.traces_with_incidents ?? 0}
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C]" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Search by incident title, ID, agent, project, or event…"
            className="w-full bg-white border border-black/[0.08] rounded-full pl-10 pr-4 py-2 text-xs text-[#252122] placeholder:text-[#78716C] focus:outline-none focus:ring-2 focus:ring-[#7F52FF]/20 focus:border-[#7F52FF] font-mono shadow-2xs"
          />
        </div>

        {/* Severity Filter */}
        <div className="flex items-center gap-2 bg-white border border-black/[0.08] rounded-full px-3.5 py-1.5 shadow-2xs">
          <Filter className="w-3.5 h-3.5 text-[#78716C]" />
          <select
            value={severityFilter}
            onChange={(e) => {
              setSeverityFilter(e.target.value);
              setPage(0);
            }}
            className="bg-transparent text-xs text-[#252122] focus:outline-none cursor-pointer font-medium"
          >
            <option value="all">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
            <option value="Informational">Informational</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 bg-white border border-black/[0.08] rounded-full px-3.5 py-1.5 shadow-2xs">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(0);
            }}
            className="bg-transparent text-xs text-[#252122] focus:outline-none cursor-pointer font-medium"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-black/[0.07] shadow-xs overflow-hidden">
        {isIncidentsLoading ? (
          <div className="p-12 text-center text-xs text-[#78716C] font-mono">Loading incidents…</div>
        ) : isError ? (
          <div className="p-12 text-center space-y-2">
            <p className="text-xs text-[#DC2626] font-medium">Failed to load incidents from API</p>
            <p className="text-[11px] text-[#78716C] font-mono">{error?.message}</p>
          </div>
        ) : sortedIncidents.length === 0 ? (
          <div className="p-16 text-center space-y-3">
            <AlertOctagon className="w-10 h-10 text-black/20 mx-auto" />
            <h4 className="text-sm font-semibold text-[#252122]">No incidents found</h4>
            <p className="text-xs text-[#5A5553] max-w-sm mx-auto">
              {search || severityFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your search criteria or filters.'
                : 'No incidents detected yet. Run detection on an ingested trace to identify suspicious agent behavior.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/[0.06] bg-[#F4F0EC]/60 text-[11px] font-mono text-[#78716C] uppercase tracking-wider">
                  <th className="py-3 px-6">Incident ID</th>
                  <th className="py-3 px-4">Title</th>
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-[#252122] select-none"
                    onClick={() => toggleSort('severity')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Severity</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="py-3 px-4">Agent / Project</th>
                  <th className="py-3 px-4">First Suspicious Event</th>
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-[#252122] select-none"
                    onClick={() => toggleSort('detection_count')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Detections</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="py-3 px-4">Status</th>
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-[#252122] select-none"
                    onClick={() => toggleSort('created_at')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Detected At</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="py-3 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04] text-xs">
                {sortedIncidents.map((incident) => (
                  <tr
                    key={incident.id}
                    onClick={() => navigate(`/incidents/${incident.id}`)}
                    className="hover:bg-[#F4F0EC]/50 cursor-pointer transition group"
                  >
                    <td className="py-3.5 px-6 font-mono text-[#7F52FF] font-medium">
                      {incident.id}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#252122] max-w-xs">
                      <div className="line-clamp-2 leading-relaxed">{incident.title}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <SeverityBadge severity={incident.severity} size="sm" />
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-[#252122]">{incident.agent_name}</div>
                      <div className="text-[11px] text-[#78716C]">{incident.project_name}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px]">
                      {incident.first_suspicious_event_id ? (
                        <span className="px-2 py-0.5 rounded-full bg-[#F4F0EC] border border-black/[0.08] text-[#5A5553]">
                          {incident.first_suspicious_event_id}
                        </span>
                      ) : (
                        <span className="text-[#78716C] italic">None</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F4F0EC] text-[#5A5553] text-[11px] border border-black/[0.08]">
                        {incident.detection_count} rule{incident.detection_count !== 1 ? 's' : ''}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold border ${
                          incident.status === 'open'
                            ? 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]'
                            : incident.status === 'resolved'
                            ? 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]'
                            : 'bg-[#F4F0EC] text-[#5A5553] border-black/[0.08]'
                        }`}
                      >
                        {incident.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#78716C] text-[11px]">
                      {formatDateTime(incident.created_at)}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <span className="text-xs font-medium text-[#7F52FF] group-hover:underline inline-flex items-center gap-1">
                        Investigate
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t border-black/[0.06] bg-[#F4F0EC]/40 text-xs text-[#5A5553]">
            <div>
              Showing {page * pageSize + 1}–{Math.min((page + 1) * pageSize, totalCount)} of {totalCount} incidents
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="p-1.5 rounded-full hover:bg-black/[0.06] disabled:opacity-40 disabled:cursor-not-allowed text-[#252122] transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-[11px] text-[#252122]">
                {page + 1} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="p-1.5 rounded-full hover:bg-black/[0.06] disabled:opacity-40 disabled:cursor-not-allowed text-[#252122] transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
