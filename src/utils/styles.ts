import type { Severity } from '../types';

export function severityColor(severity: Severity): string {
  switch (severity) {
    case 'critical':
      return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    case 'high':
      return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    case 'medium':
      return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
    case 'low':
      return 'text-sky-400 bg-sky-500/10 border-sky-500/30';
    case 'info':
      return 'text-zinc-400 bg-zinc-500/10 border-zinc-500/30';
  }
}

export function severityDot(severity: Severity): string {
  switch (severity) {
    case 'critical':
      return 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]';
    case 'high':
      return 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]';
    case 'medium':
      return 'bg-yellow-500';
    case 'low':
      return 'bg-sky-500';
    case 'info':
      return 'bg-zinc-500';
  }
}

export function zoneStatusColor(status: string): string {
  switch (status) {
    case 'secure':
      return 'border-emerald-500/40 bg-emerald-500/5';
    case 'warning':
      return 'border-amber-500/40 bg-amber-500/5';
    case 'critical':
      return 'border-rose-500/40 bg-rose-500/5';
    case 'offline':
      return 'border-zinc-600 bg-zinc-800/50';
    default:
      return 'border-zinc-700 bg-zinc-900/50';
  }
}

export function zoneStatusBadge(status: string): string {
  switch (status) {
    case 'secure':
      return 'text-emerald-400 bg-emerald-500/10';
    case 'warning':
      return 'text-amber-400 bg-amber-500/10';
    case 'critical':
      return 'text-rose-400 bg-rose-500/10';
    case 'offline':
      return 'text-zinc-500 bg-zinc-700/30';
    default:
      return 'text-zinc-400 bg-zinc-700/30';
  }
}

export function gradeColor(grade: string): string {
  if (grade.startsWith('A')) return 'text-emerald-400';
  if (grade.startsWith('B')) return 'text-amber-400';
  if (grade.startsWith('C')) return 'text-yellow-400';
  return 'text-rose-400';
}

export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
