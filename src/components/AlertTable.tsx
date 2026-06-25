import { ScrollText, Clock, ExternalLink } from 'lucide-react';
import type { TranslatedAlert } from '../types';
import { formatTimestamp } from '../data/mockLogs';
import { cn, severityColor, severityDot } from '../utils/styles';

interface AlertTableProps {
  alerts: TranslatedAlert[];
  onAlertSelect: (alertId: string) => void;
}

export default function AlertTable({ alerts, onAlertSelect }: AlertTableProps) {
  return (
    <div className="flex h-full flex-col rounded-xl bg-zinc-900/40 ring-1 ring-zinc-800">
      <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-4">
        <div className="flex items-center gap-2">
          <ScrollText className="h-4 w-4 text-amber-400" />
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Translated Security Alert Log
            </h3>
            <p className="text-xs text-zinc-500">
              Agent-translated OT/IT threats · business-readable stream
            </p>
          </div>
        </div>
        <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-400">
          {alerts.length} entries
        </span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ScrollText className="h-8 w-8 text-zinc-700" />
            <p className="mt-3 text-sm text-zinc-500">No translated alerts yet</p>
            <p className="mt-1 text-xs text-zinc-600">
              Inject a raw log from the Log Translator panel
            </p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-800/60">
            {alerts.map((alert, index) => (
              <button
                key={alert.id}
                type="button"
                onClick={() => onAlertSelect(alert.id)}
                className={cn(
                  'group flex w-full gap-4 px-5 py-4 text-left transition-all duration-200',
                  'hover:bg-zinc-800/30',
                  index === 0 && 'bg-amber-500/[0.03]',
                )}
                style={{
                  animation: index === 0 ? 'slideIn 0.4s ease-out' : undefined,
                }}
              >
                <div className="mt-1.5 flex flex-col items-center gap-1">
                  <span className={cn('h-2.5 w-2.5 rounded-full', severityDot(alert.severity))} />
                  {index < alerts.length - 1 && (
                    <span className="h-full w-px bg-zinc-800 group-last:hidden" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
                        severityColor(alert.severity),
                      )}
                    >
                      {alert.severity}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      {alert.zoneName}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-zinc-600">
                      <Clock className="h-3 w-3" />
                      {formatTimestamp(alert.timestamp)}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-zinc-200 group-hover:text-amber-100 transition-colors">
                    {alert.title}
                  </p>
                  <p className="mt-1 line-clamp-2 font-mono text-xs leading-relaxed text-zinc-500">
                    {alert.message}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      {alert.assetName}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-600">{alert.sourceIp}</span>
                    <span className="font-mono text-[10px] text-zinc-600">{alert.protocol}</span>
                  </div>
                </div>

                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-zinc-700 opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
