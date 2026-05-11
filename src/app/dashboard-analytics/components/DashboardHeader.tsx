'use client';

import React, { useState } from 'react';
import { RefreshCw, Download, ChevronDown, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const branches = [
  { id: 'branch-all', label: 'All Branches' },
  { id: 'branch-mum', label: 'Mumbai HQ' },
  { id: 'branch-del', label: 'Delhi Central' },
  { id: 'branch-blr', label: 'Bangalore South' },
  { id: 'branch-che', label: 'Chennai Port' },
  { id: 'branch-hyd', label: 'Hyderabad' },
];

const dateRanges = [
  { id: 'dr-today', label: 'Today' },
  { id: 'dr-7d', label: 'Last 7 days' },
  { id: 'dr-30d', label: 'Last 30 days' },
  { id: 'dr-mtd', label: 'Month to Date' },
  { id: 'dr-q', label: 'This Quarter' },
];

export default function DashboardHeader() {
  const [selectedBranch, setSelectedBranch] = useState('branch-all');
  const [selectedRange, setSelectedRange] = useState('dr-30d');
  const [branchOpen, setBranchOpen] = useState(false);
  const [rangeOpen, setRangeOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1200));
    setRefreshing(false);
    toast?.success('Dashboard data refreshed');
  };

  const currentBranch = branches?.find((b) => b?.id === selectedBranch);
  const currentRange = dateRanges?.find((r) => r?.id === selectedRange);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 className="page-title">Operations Dashboard</h2>
        <div className="flex items-center gap-2 mt-1">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <p className="text-sm text-muted-foreground">
            Live data · Last updated{' '}
            <span className="font-semibold text-foreground">2 minutes ago</span>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2.5 flex-wrap">
        {/* Branch Selector */}
        <div className="relative">
          <button
            onClick={() => { setBranchOpen(!branchOpen); setRangeOpen(false); }}
            className="flex items-center gap-2 px-3.5 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            {currentBranch?.label}
            <ChevronDown size={14} className="text-muted-foreground" />
          </button>
          {branchOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-48 bg-card border border-border rounded-xl shadow-elevated z-20 py-1 scale-in">
              {branches?.map((b) => (
                <button
                  key={b?.id}
                  onClick={() => { setSelectedBranch(b?.id); setBranchOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    b?.id === selectedBranch
                      ? 'text-primary font-semibold bg-secondary' :'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {b?.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Date Range */}
        <div className="relative">
          <button
            onClick={() => { setRangeOpen(!rangeOpen); setBranchOpen(false); }}
            className="flex items-center gap-2 px-3.5 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            <Calendar size={14} className="text-muted-foreground" />
            {currentRange?.label}
            <ChevronDown size={14} className="text-muted-foreground" />
          </button>
          {rangeOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-44 bg-card border border-border rounded-xl shadow-elevated z-20 py-1 scale-in">
              {dateRanges?.map((r) => (
                <button
                  key={r?.id}
                  onClick={() => { setSelectedRange(r?.id); setRangeOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    r?.id === selectedRange
                      ? 'text-primary font-semibold bg-secondary' :'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {r?.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="p-2 rounded-lg bg-card border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          title="Refresh dashboard data"
        >
          <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
        </button>

        <button
          onClick={() => toast?.success('Report export started — check your email shortly')}
          className="btn-secondary py-2 text-sm"
        >
          <Download size={15} />
          Export
        </button>
      </div>
    </div>
  );
}