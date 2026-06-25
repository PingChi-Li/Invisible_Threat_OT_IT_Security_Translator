import { useEffect, useState } from 'react';
import {
  Zap,
  Search,
  Database,
  Brain,
  LayoutDashboard,
  CheckCircle2,
  Loader2,
  FileJson,
  ChevronRight,
} from 'lucide-react';
import type { ProcessingState, RawLogEntry } from '../types';
import { RAW_LOG_SAMPLES } from '../data/mockLogs';
import { cn } from '../utils/styles';

interface LogSimulatorProps {
  processing: ProcessingState;
  injectedLogIds: Set<string>;
  onInject: (log: RawLogEntry) => void;
  isProcessing: boolean;
}

const STEPS = [
  {
    id: 'extracting' as const,
    label: 'Extract Indicators',
    description: 'Parsing IPs, protocols, alert signatures from raw telemetry',
    icon: Search,
  },
  {
    id: 'rag' as const,
    label: 'RAG Pipeline',
    description: 'Querying Asset Knowledge Base for physical asset mapping',
    icon: Database,
  },
  {
    id: 'translating' as const,
    label: 'Business Risk Translation',
    description: 'Generating executive-readable impact assessment',
    icon: Brain,
  },
  {
    id: 'updating' as const,
    label: 'Dashboard Update',
    description: 'Pushing translated alert to live executive dashboard',
    icon: LayoutDashboard,
  },
];

const stepOrder = ['extracting', 'rag', 'translating', 'updating', 'complete'] as const;

function stepIndex(step: ProcessingState['step']): number {
  return stepOrder.indexOf(step);
}

export default function LogSimulator({
  processing,
  injectedLogIds,
  onInject,
  isProcessing,
}: LogSimulatorProps) {
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  return (
    <div className="flex h-full flex-col rounded-xl bg-zinc-900/40 ring-1 ring-zinc-800">
      <div className="border-b border-zinc-800/80 px-5 py-4">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-amber-400" />
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">Ingest Simulation Panel</h3>
            <p className="text-xs text-zinc-500">
              Inject raw cyber threat logs · watch the agentic RAG workflow
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-600">
          Raw Log Sources
        </p>
        <div className="space-y-2">
          {RAW_LOG_SAMPLES.map((log) => {
            const isInjected = injectedLogIds.has(log.id);
            const isActive = processing.activeLogId === log.id;
            const isExpanded = expandedLogId === log.id;

            return (
              <div
                key={log.id}
                className={cn(
                  'overflow-hidden rounded-lg ring-1 transition-all duration-200',
                  isActive
                    ? 'ring-amber-500/40 bg-amber-500/5'
                    : isInjected
                      ? 'ring-emerald-500/20 bg-emerald-500/[0.02]'
                      : 'ring-zinc-800 bg-zinc-900/60',
                )}
              >
                <div className="flex items-start gap-3 p-3">
                  <div className="mt-0.5 rounded-md bg-zinc-800 p-1.5">
                    <FileJson className="h-3.5 w-3.5 text-zinc-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-zinc-200">{log.label}</p>
                      {isInjected && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-500">{log.source}</p>
                    <p className="mt-1 text-xs text-zinc-600">{log.description}</p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => setExpandedLogId(isExpanded ? null : log.id)}
                      className="rounded-md px-2 py-1 text-[10px] text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300"
                    >
                      {isExpanded ? 'Hide' : 'Preview'}
                    </button>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => onInject(log)}
                      className={cn(
                        'flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-200',
                        isProcessing
                          ? 'cursor-not-allowed bg-zinc-800 text-zinc-600'
                          : 'bg-amber-500/90 text-zinc-950 hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/20',
                      )}
                    >
                      {isActive ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Zap className="h-3 w-3" />
                      )}
                      Inject
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <pre className="max-h-32 overflow-auto border-t border-zinc-800/80 bg-zinc-950/80 p-3 font-mono text-[10px] leading-relaxed text-zinc-500">
                    {log.rawContent}
                  </pre>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-600">
            Agent Processing Pipeline
          </p>
          <div className="space-y-0">
            {STEPS.map((step, idx) => {
              const currentIdx = stepIndex(processing.step);
              const thisIdx = stepIndex(step.id);
              const isComplete =
                processing.step === 'complete' || currentIdx > thisIdx;
              const isCurrent = processing.step === step.id;
              const Icon = step.icon;

              return (
                <div key={step.id} className="relative flex gap-3">
                  {idx < STEPS.length - 1 && (
                    <div
                      className={cn(
                        'absolute left-[15px] top-8 h-[calc(100%-8px)] w-px transition-colors duration-500',
                        isComplete ? 'bg-emerald-500/50' : 'bg-zinc-800',
                      )}
                    />
                  )}
                  <div
                    className={cn(
                      'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-2 transition-all duration-300',
                      isComplete
                        ? 'bg-emerald-500/20 ring-emerald-500/50 text-emerald-400'
                        : isCurrent
                          ? 'bg-amber-500/20 ring-amber-500/50 text-amber-400'
                          : 'bg-zinc-900 ring-zinc-800 text-zinc-600',
                    )}
                  >
                    {isComplete ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : isCurrent ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Icon className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <div className="pb-5 pt-0.5">
                    <p
                      className={cn(
                        'text-sm font-medium transition-colors',
                        isCurrent
                          ? 'text-amber-400'
                          : isComplete
                            ? 'text-emerald-400'
                            : 'text-zinc-500',
                      )}
                    >
                      Step {idx + 1}: {step.label}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-600">{step.description}</p>

                    {isCurrent && processing.step === 'extracting' && (
                      <IndicatorChips items={processing.extractedIndicators} delay={0} />
                    )}
                    {isCurrent && processing.step === 'rag' && processing.ragMatch && (
                      <div className="mt-2 rounded-lg bg-zinc-950/80 p-2.5 ring-1 ring-emerald-500/20">
                        <p className="text-[10px] font-semibold uppercase text-emerald-500">
                          RAG Match
                        </p>
                        <p className="mt-1 font-mono text-[11px] leading-relaxed text-zinc-400">
                          {processing.ragMatch}
                        </p>
                      </div>
                    )}
                    {isCurrent && processing.step === 'translating' && processing.businessImpact && (
                      <div className="mt-2 rounded-lg bg-zinc-950/80 p-2.5 ring-1 ring-amber-500/20">
                        <p className="text-[10px] font-semibold uppercase text-amber-500">
                          Impact Assessment
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                          {processing.businessImpact}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {processing.step === 'complete' && (
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2.5 ring-1 ring-emerald-500/20">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <p className="text-xs font-medium text-emerald-400">
                Pipeline complete — dashboard updated with translated alert
              </p>
              <ChevronRight className="ml-auto h-3.5 w-3.5 text-emerald-500" />
            </div>
          )}

          {processing.step === 'idle' && (
            <p className="mt-4 text-center text-xs text-zinc-600">
              Select a raw log above and click Inject to simulate the agent workflow
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function IndicatorChips({ items, delay }: { items: string[]; delay: number }) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (items.length === 0) return;
    setVisible(0);
    const timers = items.map((_, i) =>
      setTimeout(() => setVisible(i + 1), delay + i * 200),
    );
    return () => timers.forEach(clearTimeout);
  }, [items, delay]);

  if (items.length === 0) return null;

  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {items.slice(0, visible).map((item) => (
        <span
          key={item}
          className="animate-[fadeIn_0.3s_ease-out] rounded bg-zinc-800 px-2 py-0.5 font-mono text-[10px] text-amber-300/90"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
