import {
  Flame,
  Cog,
  Monitor,
  Snowflake,
  ChevronRight,
  Network,
} from 'lucide-react';
import type { FacilityZone } from '../types';
import { cn, zoneStatusBadge, zoneStatusColor } from '../utils/styles';

interface FacilityMapProps {
  zones: FacilityZone[];
  onZoneSelect: (zoneId: string) => void;
}

const zoneIcons: Record<string, React.ReactNode> = {
  'zone-a': <Flame className="h-5 w-5" />,
  'zone-b': <Cog className="h-5 w-5" />,
  'zone-c': <Monitor className="h-5 w-5" />,
  'zone-d': <Snowflake className="h-5 w-5" />,
};

const zoneIconAccent: Record<string, string> = {
  'zone-a': 'text-amber-400 bg-amber-500/10',
  'zone-b': 'text-rose-400 bg-rose-500/10',
  'zone-c': 'text-sky-400 bg-sky-500/10',
  'zone-d': 'text-cyan-400 bg-cyan-500/10',
};

export default function FacilityMap({ zones, onZoneSelect }: FacilityMapProps) {
  return (
    <div className="rounded-xl bg-zinc-900/40 ring-1 ring-zinc-800">
      <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Physical Facility Infrastructure View
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500">
            Meridian Plant · 4 operational zones · click for asset detail
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
          <Network className="h-3.5 w-3.5" />
          <span>Live topology</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2">
        {zones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => onZoneSelect(zone.id)}
            className={cn(
              'group relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-300',
              'hover:scale-[1.01] hover:shadow-lg hover:shadow-zinc-950/40',
              zoneStatusColor(zone.status),
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                    zoneIconAccent[zone.id],
                  )}
                >
                  {zoneIcons[zone.id]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      {zone.name}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase',
                        zoneStatusBadge(zone.status),
                      )}
                    >
                      {zone.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-zinc-100">{zone.label}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                    {zone.description}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-400" />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-800/60 pt-3">
              <span className="text-[10px] text-zinc-600">
                {zone.assetCount} assets · {zone.criticality}
              </span>
              {zone.activeAlerts > 0 && (
                <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-400">
                  {zone.activeAlerts} active alert{zone.activeAlerts !== 1 ? 's' : ''}
                </span>
              )}
              <div className="ml-auto flex flex-wrap gap-1">
                {zone.protocols.slice(0, 2).map((proto) => (
                  <span
                    key={proto}
                    className="rounded bg-zinc-800/80 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500"
                  >
                    {proto}
                  </span>
                ))}
              </div>
            </div>

            {zone.status === 'critical' && (
              <div className="pointer-events-none absolute inset-0 animate-pulse rounded-xl ring-2 ring-rose-500/30" />
            )}
          </button>
        ))}
      </div>

      <div className="border-t border-zinc-800/80 px-5 py-3">
        <div className="flex items-center justify-center gap-6 text-[10px] text-zinc-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Secure
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" /> Warning
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" /> Critical
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <span className="h-0.5 w-8 border-t border-dashed border-zinc-700" />
            OT ↔ IT boundary
          </span>
        </div>
      </div>
    </div>
  );
}
