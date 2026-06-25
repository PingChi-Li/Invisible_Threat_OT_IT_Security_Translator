export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type ZoneStatus = 'secure' | 'warning' | 'critical' | 'offline';

export type ProcessingStep =
  | 'idle'
  | 'extracting'
  | 'rag'
  | 'translating'
  | 'updating'
  | 'complete';

export interface FacilityZone {
  id: string;
  name: string;
  label: string;
  description: string;
  status: ZoneStatus;
  assetCount: number;
  activeAlerts: number;
  protocols: string[];
  criticality: 'Tier 1' | 'Tier 2' | 'Tier 3';
}

export interface VulnerabilityRecord {
  id: string;
  cve?: string;
  title: string;
  severity: Severity;
  discoveredAt: string;
  status: 'open' | 'mitigated' | 'accepted';
}

export interface AssetProfile {
  id: string;
  name: string;
  zoneId: string;
  ipAddress: string;
  assetType: string;
  manufacturer: string;
  firmware: string;
  businessFunction: string;
  financialImpactPerHour: number;
  vulnerabilities: VulnerabilityRecord[];
  ragContextSnippet: string;
}

export interface TranslatedAlert {
  id: string;
  zoneId: string;
  zoneName: string;
  severity: Severity;
  title: string;
  message: string;
  assetId: string;
  assetName: string;
  sourceIp: string;
  protocol: string;
  timestamp: string;
  financialExposure: number;
  ragContextSnippet: string;
  rawLogId: string;
  indicators: string[];
}

export interface DashboardMetrics {
  securityPostureScore: number;
  securityGrade: string;
  activeAnomalies: number;
  protectedAssets: number;
  financialRiskExposure: number;
}

export interface RawLogEntry {
  id: string;
  label: string;
  source: string;
  description: string;
  rawContent: string;
  indicators: {
    ips: string[];
    protocols: string[];
    signatures: string[];
    ports: number[];
  };
  mappedAssetId: string;
  translation: {
    severity: Severity;
    title: string;
    message: string;
    financialExposure: number;
    ragContextSnippet: string;
  };
}

export interface ProcessingState {
  step: ProcessingStep;
  activeLogId: string | null;
  extractedIndicators: string[];
  ragMatch: string | null;
  businessImpact: string | null;
}

export interface DrawerSelection {
  type: 'zone' | 'alert';
  zoneId?: string;
  alertId?: string;
}
