import {
  LayoutDashboard,
  Shield,
  Activity,
  FileSearch,
  Settings,
  Bell,
  ChevronRight,
} from 'lucide-react';
import { cn } from '../utils/styles';

interface SidebarProps {
  activeView: 'dashboard' | 'simulator';
  onViewChange: (view: 'dashboard' | 'simulator') => void;
}

const navItems = [
  { id: 'dashboard' as const, label: 'Executive Dashboard', icon: LayoutDashboard },
  { id: 'simulator' as const, label: 'Log Translator', icon: FileSearch },
];

const secondaryItems = [
  { label: 'Asset Knowledge Base', icon: Shield },
  { label: 'Agent Pipelines', icon: Activity },
  { label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-zinc-800/80 bg-zinc-950">
      <div className="border-b border-zinc-800/80 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/20 to-rose-500/20 ring-1 ring-amber-500/30">
            <Shield className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              OT/IT Security
            </p>
            <h1 className="text-sm font-semibold leading-tight text-zinc-100">
              Invisible Threat
            </h1>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-600">
          Primary
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onViewChange(item.id)}
              className={cn(
                'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-zinc-800/80 text-amber-400 shadow-inner shadow-zinc-900/50'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200',
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4 transition-colors',
                  isActive ? 'text-amber-400' : 'text-zinc-500 group-hover:text-zinc-300',
                )}
              />
              {item.label}
              {isActive && (
                <ChevronRight className="ml-auto h-3.5 w-3.5 text-amber-500/70" />
              )}
            </button>
          );
        })}

        <p className="mb-2 mt-6 px-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-600">
          Platform
        </p>
        {secondaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              className="flex w-full cursor-default items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-900/50"
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-zinc-800/80 p-4">
        <div className="rounded-lg bg-zinc-900/60 p-3 ring-1 ring-zinc-800">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-emerald-400">Agent Online</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">
            Mock RAG pipeline ready · 5 asset mappings loaded
          </p>
        </div>
      </div>
    </aside>
  );
}

export function SidebarMobileBadge() {
  return (
    <div className="flex items-center gap-2 rounded-full bg-rose-500/10 px-2.5 py-1 text-xs text-rose-400 ring-1 ring-rose-500/20">
      <Bell className="h-3 w-3" />
      <span>Live</span>
    </div>
  );
}
