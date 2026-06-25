import { X, Server, ShieldAlert, BookOpen, DollarSign, MapPin } from 'lucide-react';
import type { DrawerSelection, FacilityZone, TranslatedAlert } from '../types';
import { getAssetById, formatCurrency, formatTimestamp } from '../data/mockLogs';
import { cn, severityColor, zoneStatusBadge } from '../utils/styles';

interface AssetDrawerProps {
  selection: DrawerSelection | null;
  zones: FacilityZone[];
  alerts: TranslatedAlert[];
  onClose: () => void;
}

export default function AssetDrawer({
  selection,
  zones,
  alerts,
  onClose,
}: AssetDrawerProps) {
  if (!selection) return null;

  const alert = selection.type === 'alert' ? alerts.find((a) => a.id === selection.alertId) : null;
  const zone =
    selection.type === 'zone'
      ? zones.find((z) => z.id === selection.zoneId)
      : alert
        ? zones.find((z) => z.id === alert.zoneId)
        : null;

  const assetId = alert?.assetId ?? null;
  const asset = assetId ? getAssetById(assetId) : null;
  const ragSnippet = alert?.ragContextSnippet ?? asset?.ragContextSnippet;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-zinc-950/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden
      />
      <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-zinc-800 bg-zinc-950 shadow-2xl shadow-zinc-950 animate-[slideInRight_0.3s_ease-out]">
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
              {selection.type === 'zone' ? 'Zone Profile' : 'Alert Detail'}
            </p>
            <h3 className="mt-0.5 text-lg font-semibold text-zinc-100">
              {zone?.label ?? alert?.title ?? 'Asset Detail'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-900 hover:text-zinc-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {zone && (
            <section>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <MapPin className="h-3.5 w-3.5" />
                <span>{zone.name}</span>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase',
                    zoneStatusBadge(zone.status),
                  )}
                >
                  {zone.status}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{zone.description}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Stat label="Assets" value={String(zone.assetCount)} />
                <Stat label="Active Alerts" value={String(zone.activeAlerts)} />
                <Stat label="Criticality" value={zone.criticality} />
                <Stat label="Protocols" value={zone.protocols.length.toString()} />
              </div>
            </section>
          )}

          {alert && (
            <section className="rounded-xl bg-zinc-900/60 p-4 ring-1 ring-zinc-800">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-rose-400" />
                <h4 className="text-sm font-semibold text-zinc-200">Threat Summary</h4>
              </div>
              <span
                className={cn(
                  'mt-3 inline-block rounded border px-2 py-0.5 text-[10px] font-bold uppercase',
                  severityColor(alert.severity),
                )}
              >
                {alert.severity}
              </span>
              <p className="mt-2 text-sm font-medium text-zinc-200">{alert.title}</p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-500">{alert.message}</p>
              <p className="mt-3 text-[10px] text-zinc-600">
                Detected {formatTimestamp(alert.timestamp)}
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-rose-500/5 px-3 py-2 ring-1 ring-rose-500/10">
                <DollarSign className="h-4 w-4 text-rose-400" />
                <span className="text-xs text-zinc-400">
                  Financial exposure:{' '}
                  <span className="font-semibold text-rose-400">
                    {formatCurrency(alert.financialExposure)}/hr
                  </span>
                </span>
              </div>
            </section>
          )}

          {asset && (
            <section>
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4 text-sky-400" />
                <h4 className="text-sm font-semibold text-zinc-200">Asset Profile</h4>
              </div>
              <div className="mt-3 space-y-2 rounded-xl bg-zinc-900/60 p-4 ring-1 ring-zinc-800">
                <DetailRow label="Asset Name" value={asset.name} />
                <DetailRow label="IP Address" value={asset.ipAddress} mono />
                <DetailRow label="Type" value={asset.assetType} />
                <DetailRow label="Manufacturer" value={asset.manufacturer} />
                <DetailRow label="Firmware" value={asset.firmware} />
                <DetailRow label="Business Function" value={asset.businessFunction} />
                <DetailRow
                  label="Downtime Impact"
                  value={`${formatCurrency(asset.financialImpactPerHour)}/hr`}
                />
              </div>
            </section>
          )}

          {asset && asset.vulnerabilities.length > 0 && (
            <section>
              <h4 className="text-sm font-semibold text-zinc-200">Vulnerability History</h4>
              <div className="mt-3 space-y-2">
                {asset.vulnerabilities.map((vuln) => (
                  <div
                    key={vuln.id}
                    className="rounded-lg bg-zinc-900/60 p-3 ring-1 ring-zinc-800"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'rounded border px-1.5 py-0.5 text-[9px] font-bold uppercase',
                          severityColor(vuln.severity),
                        )}
                      >
                        {vuln.severity}
                      </span>
                      <span className="text-[10px] capitalize text-zinc-600">{vuln.status}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-zinc-300">{vuln.title}</p>
                    {vuln.cve && (
                      <p className="mt-0.5 font-mono text-[10px] text-zinc-500">{vuln.cve}</p>
                    )}
                    <p className="mt-1 text-[10px] text-zinc-600">Found {vuln.discoveredAt}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {alert && alert.indicators.length > 0 && (
            <section>
              <h4 className="text-sm font-semibold text-zinc-200">Extracted Indicators</h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {alert.indicators.map((ind) => (
                  <span
                    key={ind}
                    className="rounded bg-zinc-800 px-2 py-1 font-mono text-[10px] text-amber-300/90"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </section>
          )}

          {ragSnippet && (
            <section>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-emerald-400" />
                <h4 className="text-sm font-semibold text-zinc-200">RAG Context Snippet</h4>
              </div>
              <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-500">
                  Retrieved from Asset Knowledge Base
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-400">
                  {ragSnippet}
                </p>
              </div>
            </section>
          )}
        </div>
      </aside>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-zinc-900/60 px-3 py-2 ring-1 ring-zinc-800">
      <p className="text-[10px] text-zinc-600">{label}</p>
      <p className="text-sm font-semibold text-zinc-200">{value}</p>
    </div>
  );
}

function DetailRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <p className="text-[10px] text-zinc-600">{label}</p>
      <p className={cn('text-xs text-zinc-300', mono && 'font-mono')}>{value}</p>
    </div>
  );
}
