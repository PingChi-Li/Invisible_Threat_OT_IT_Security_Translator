import { Bell, Search, User, Radio } from 'lucide-react';
import { SidebarMobileBadge } from './Sidebar';
import type { DashboardMetrics } from '../types';
import { formatCurrency } from '../data/mockLogs';

interface HeaderProps {
  metrics: DashboardMetrics;
  alertCount: number;
}

export default function Header({ metrics, alertCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
              Executive Security Dashboard
            </h2>
            <SidebarMobileBadge />
          </div>
          <p className="mt-0.5 text-sm text-zinc-500">
            Meridian Manufacturing Plant · OT/IT Convergence Monitor
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-lg bg-zinc-900/80 px-3 py-2 ring-1 ring-zinc-800 md:flex">
            <Search className="h-4 w-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search assets, zones, alerts..."
              className="w-48 bg-transparent text-sm text-zinc-300 placeholder:text-zinc-600 outline-none"
              readOnly
            />
          </div>

          <div className="hidden items-center gap-1.5 rounded-lg bg-zinc-900/60 px-3 py-2 text-xs text-zinc-400 ring-1 ring-zinc-800 lg:flex">
            <Radio className="h-3.5 w-3.5 text-emerald-500" />
            <span>Exposure:</span>
            <span className="font-semibold text-amber-400">
              {formatCurrency(metrics.financialRiskExposure)}/hr
            </span>
          </div>

          <button
            type="button"
            className="relative rounded-lg p-2.5 text-zinc-400 ring-1 ring-zinc-800 transition-colors hover:bg-zinc-900 hover:text-zinc-200"
          >
            <Bell className="h-4 w-4" />
            {alertCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {alertCount > 9 ? '9+' : alertCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-2 rounded-lg bg-zinc-900/60 py-1.5 pl-1.5 pr-3 ring-1 ring-zinc-800">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-zinc-700 to-zinc-800">
              <User className="h-3.5 w-3.5 text-zinc-300" />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-zinc-200">CISO Dashboard</p>
              <p className="text-[10px] text-zinc-500">Executive View</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
