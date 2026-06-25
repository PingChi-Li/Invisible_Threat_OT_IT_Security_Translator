import { useCallback, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricsGrid from './components/MetricsGrid';
import FacilityMap from './components/FacilityMap';
import AlertTable from './components/AlertTable';
import LogSimulator from './components/LogSimulator';
import AssetDrawer from './components/AssetDrawer';
import type {
  DashboardMetrics,
  DrawerSelection,
  FacilityZone,
  ProcessingState,
  RawLogEntry,
  TranslatedAlert,
  ZoneStatus,
} from './types';
import {
  INITIAL_ALERTS,
  INITIAL_METRICS,
  INITIAL_ZONES,
  getAssetById,
} from './data/mockLogs';

const STEP_DELAYS = {
  extracting: 1400,
  rag: 1600,
  translating: 1400,
  updating: 900,
} as const;

function computeGrade(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 85) return 'A-';
  if (score >= 80) return 'B+';
  if (score >= 75) return 'B';
  if (score >= 70) return 'B-';
  if (score >= 65) return 'C+';
  return 'C';
}

function severityWeight(severity: TranslatedAlert['severity']): number {
  switch (severity) {
    case 'critical':
      return 12;
    case 'high':
      return 8;
    case 'medium':
      return 4;
    case 'low':
      return 2;
    default:
      return 0;
  }
}

function zoneStatusFromAlerts(alertCount: number, hasCritical: boolean): ZoneStatus {
  if (hasCritical) return 'critical';
  if (alertCount > 0) return 'warning';
  return 'secure';
}

export default function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'simulator'>('dashboard');
  const [zones, setZones] = useState<FacilityZone[]>(INITIAL_ZONES);
  const [alerts, setAlerts] = useState<TranslatedAlert[]>(INITIAL_ALERTS);
  const [metrics, setMetrics] = useState<DashboardMetrics>(INITIAL_METRICS);
  const [processing, setProcessing] = useState<ProcessingState>({
    step: 'idle',
    activeLogId: null,
    extractedIndicators: [],
    ragMatch: null,
    businessImpact: null,
  });
  const [injectedLogIds, setInjectedLogIds] = useState<Set<string>>(new Set());
  const [drawerSelection, setDrawerSelection] = useState<DrawerSelection | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const recalculateMetrics = useCallback((nextAlerts: TranslatedAlert[], nextZones: FacilityZone[]) => {
    const activeAnomalies = nextAlerts.filter(
      (a) => a.severity === 'critical' || a.severity === 'high' || a.severity === 'medium',
    ).length;

    const financialRiskExposure = nextAlerts.reduce(
      (max, a) => Math.max(max, a.financialExposure),
      0,
    );

    const posturePenalty = nextAlerts.reduce((sum, a) => sum + severityWeight(a.severity), 0);
    const securityPostureScore = Math.max(42, Math.min(98, 88 - posturePenalty));
    const protectedAssets = nextZones.reduce((sum, z) => sum + z.assetCount, 0);

    setMetrics({
      securityPostureScore,
      securityGrade: computeGrade(securityPostureScore),
      activeAnomalies,
      protectedAssets,
      financialRiskExposure,
    });
  }, []);

  const handleInject = useCallback(
    async (log: RawLogEntry) => {
      if (isProcessing) return;
      setIsProcessing(true);
      setActiveView('simulator');

      const asset = getAssetById(log.mappedAssetId);
      const indicators = [
        ...log.indicators.ips,
        ...log.indicators.protocols,
        ...log.indicators.signatures.slice(0, 1),
        ...log.indicators.ports.map((p) => `port:${p}`),
      ];

      setProcessing({
        step: 'extracting',
        activeLogId: log.id,
        extractedIndicators: [],
        ragMatch: null,
        businessImpact: null,
      });

      await delay(300);
      setProcessing((p) => ({ ...p, extractedIndicators: indicators }));
      await delay(STEP_DELAYS.extracting);

      const ragMatch = asset
        ? `Query: IP ${asset.ipAddress} → Match: "${asset.name}" (${asset.zoneId.toUpperCase()}) · Confidence: 0.97`
        : 'No asset match found';

      setProcessing((p) => ({
        ...p,
        step: 'rag',
        ragMatch,
      }));
      await delay(STEP_DELAYS.rag);

      const businessImpact = `${log.translation.message} Estimated business impact: $${log.translation.financialExposure.toLocaleString()}/hr production exposure.`;

      setProcessing((p) => ({
        ...p,
        step: 'translating',
        businessImpact,
      }));
      await delay(STEP_DELAYS.translating);

      setProcessing((p) => ({ ...p, step: 'updating' }));
      await delay(STEP_DELAYS.updating);

      const zone = INITIAL_ZONES.find((z) => z.id === asset?.zoneId);
      const newAlert: TranslatedAlert = {
        id: `alert-${log.id}-${Date.now()}`,
        zoneId: asset?.zoneId ?? 'zone-c',
        zoneName: zone?.name ?? 'Unknown',
        severity: log.translation.severity,
        title: log.translation.title,
        message: log.translation.message,
        assetId: log.mappedAssetId,
        assetName: asset?.name ?? 'Unknown Asset',
        sourceIp: log.indicators.ips[0] ?? '0.0.0.0',
        protocol: log.indicators.protocols[0] ?? 'Unknown',
        timestamp: new Date().toISOString(),
        financialExposure: log.translation.financialExposure,
        ragContextSnippet: log.translation.ragContextSnippet,
        rawLogId: log.id,
        indicators,
      };

      setAlerts((prev) => {
        const next = [newAlert, ...prev];
        setZones((currentZones) => {
          const updatedZones = currentZones.map((zone) => {
            if (zone.id !== newAlert.zoneId) return zone;
            const newAlertCount = zone.activeAlerts + 1;
            const hasCritical =
              newAlert.severity === 'critical' || zone.status === 'critical';
            return {
              ...zone,
              activeAlerts: newAlertCount,
              status: zoneStatusFromAlerts(newAlertCount, hasCritical),
            };
          });
          recalculateMetrics(next, updatedZones);
          return updatedZones;
        });
        return next;
      });

      setInjectedLogIds((prev) => new Set(prev).add(log.id));
      setProcessing((p) => ({ ...p, step: 'complete' }));
      setIsProcessing(false);

      await delay(2000);
      setProcessing({
        step: 'idle',
        activeLogId: null,
        extractedIndicators: [],
        ragMatch: null,
        businessImpact: null,
      });
      setActiveView('dashboard');
    },
    [isProcessing, recalculateMetrics],
  );

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header metrics={metrics} alertCount={alerts.length} />

        <main className="flex-1 overflow-y-auto">
          {activeView === 'dashboard' ? (
            <div className="space-y-5 p-6">
              <MetricsGrid metrics={metrics} />

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
                <div className="xl:col-span-3">
                  <FacilityMap zones={zones} onZoneSelect={(id) => setDrawerSelection({ type: 'zone', zoneId: id })} />
                </div>
                <div className="xl:col-span-2 min-h-[420px]">
                  <AlertTable
                    alerts={alerts}
                    onAlertSelect={(id) => setDrawerSelection({ type: 'alert', alertId: id })}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid h-full grid-cols-1 gap-5 p-6 lg:grid-cols-2">
              <div className="min-h-[600px]">
                <LogSimulator
                  processing={processing}
                  injectedLogIds={injectedLogIds}
                  onInject={handleInject}
                  isProcessing={isProcessing}
                />
              </div>
              <div className="space-y-5">
                <MetricsGrid metrics={metrics} />
                <div className="min-h-[360px]">
                  <AlertTable
                    alerts={alerts}
                    onAlertSelect={(id) => setDrawerSelection({ type: 'alert', alertId: id })}
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <AssetDrawer
        selection={drawerSelection}
        zones={zones}
        alerts={alerts}
        onClose={() => setDrawerSelection(null)}
      />

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
