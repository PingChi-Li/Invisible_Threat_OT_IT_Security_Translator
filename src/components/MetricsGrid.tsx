import type { ReactNode } from 'react';
import {
  Shield,
  AlertTriangle,
  Factory,
  DollarSign,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import type { DashboardMetrics } from '../types';
import { formatCurrency } from '../data/mockLogs';
import { cn, gradeColor } from '../utils/styles';

interface MetricsGridProps {
  metrics: DashboardMetrics;
}

interface MetricCardProps {
  label: string;
  value: ReactNode;
  subtext: string;
  icon: ReactNode;
  accent: 'emerald' | 'amber' | 'rose' | 'sky';
  trend?: { direction: 'up' | 'down'; label: string };
}

function accentRing(accent: MetricCardProps['accent']) {
  const map = {
    emerald: 'from-emerald-500/10 to-transparent ring-emerald-500/20',
    amber: 'from-amber-500/10 to-transparent ring-amber-500/20',
    rose: 'from-rose-500/10 to-transparent ring-rose-500/20',
    sky: 'from-sky-500/10 to-transparent ring-sky-500/20',
  };
  return map[accent];
}

function MetricCard({ label, value, subtext, icon, accent, trend }: MetricCardProps) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl bg-zinc-900/50 p-5 ring-1 ring-zinc-800 transition-all duration-300 hover:ring-zinc-700',
        'hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-950/50',
      )}
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-60',
          accentRing(accent),
        )}
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-100">{value}</p>
          <p className="mt-1 text-xs text-zinc-500">{subtext}</p>
          {trend && (
            <div
              className={cn(
                'mt-2 flex items-center gap-1 text-xs font-medium',
                trend.direction === 'down' ? 'text-emerald-400' : 'text-rose-400',
              )}
            >
              {trend.direction === 'down' ? (
                <TrendingDown className="h-3 w-3" />
              ) : (
                <TrendingUp className="h-3 w-3" />
              )}
              {trend.label}
            </div>
          )}
        </div>
        <div className="rounded-lg bg-zinc-800/80 p-2.5 ring-1 ring-zinc-700/50">{icon}</div>
      </div>
    </div>
  );
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  const postureTrend =
    metrics.securityPostureScore >= 75
      ? { direction: 'down' as const, label: '2 pts vs. last week' }
      : { direction: 'up' as const, label: 'Risk elevated' };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        label="Overall Security Posture"
        value={
          <span>
            {metrics.securityPostureScore}
            <span className={cn('ml-2 text-xl', gradeColor(metrics.securityGrade))}>
              {metrics.securityGrade}
            </span>
          </span>
        }
        subtext="Composite OT/IT risk score across all zones"
        icon={<Shield className="h-5 w-5 text-emerald-400" />}
        accent="emerald"
        trend={postureTrend}
      />
      <MetricCard
        label="Active Anomalies"
        value={String(metrics.activeAnomalies)}
        subtext="Translated threats requiring executive review"
        icon={<AlertTriangle className="h-5 w-5 text-amber-400" />}
        accent="amber"
        trend={
          metrics.activeAnomalies > 0
            ? { direction: 'up', label: `${metrics.activeAnomalies} new in 24h` }
            : undefined
        }
      />
      <MetricCard
        label="Protected Physical Assets"
        value={String(metrics.protectedAssets)}
        subtext="OT devices under active monitoring"
        icon={<Factory className="h-5 w-5 text-sky-400" />}
        accent="sky"
      />
      <MetricCard
        label="Financial Risk Exposure"
        value={formatCurrency(metrics.financialRiskExposure)}
        subtext="Estimated hourly downtime impact"
        icon={<DollarSign className="h-5 w-5 text-rose-400" />}
        accent="rose"
        trend={
          metrics.financialRiskExposure > 200000
            ? { direction: 'up', label: 'Tier-1 exposure active' }
            : undefined
        }
      />
    </div>
  );
}
