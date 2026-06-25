import type {
  AssetProfile,
  DashboardMetrics,
  FacilityZone,
  RawLogEntry,
  TranslatedAlert,
} from '../types';

export const INITIAL_ZONES: FacilityZone[] = [
  {
    id: 'zone-a',
    name: 'Zone A',
    label: 'Gas Intake & Distribution',
    description:
      'Primary natural gas intake manifold, pressure regulators, and metering skids feeding downstream production.',
    status: 'secure',
    assetCount: 14,
    activeAlerts: 0,
    protocols: ['Modbus TCP', 'DNP3', 'OPC-UA'],
    criticality: 'Tier 1',
  },
  {
    id: 'zone-b',
    name: 'Zone B',
    label: 'Valve Assembly Line',
    description:
      'Automated valve assembly PLCs, robotic weld stations, and SCADA historians on the production floor.',
    status: 'warning',
    assetCount: 22,
    activeAlerts: 1,
    protocols: ['Modbus TCP', 'EtherNet/IP', 'Profinet'],
    criticality: 'Tier 1',
  },
  {
    id: 'zone-c',
    name: 'Zone C',
    label: 'IT Office Network',
    description:
      'Corporate VLAN bridging ERP, engineering workstations, and DMZ jump hosts with OT firewall segmentation.',
    status: 'secure',
    assetCount: 48,
    activeAlerts: 0,
    protocols: ['HTTPS', 'RDP', 'SMB', 'SNMP'],
    criticality: 'Tier 2',
  },
  {
    id: 'zone-d',
    name: 'Zone D',
    label: 'Cooling & Utilities',
    description:
      'HVAC chillers, backup generators, and water treatment controllers supporting continuous manufacturing.',
    status: 'secure',
    assetCount: 9,
    activeAlerts: 0,
    protocols: ['BACnet/IP', 'Modbus RTU'],
    criticality: 'Tier 2',
  },
];

export const ASSET_KNOWLEDGE_BASE: AssetProfile[] = [
  {
    id: 'asset-gas-rig-3',
    name: 'Physical Gas Regulator Testing Rig #3',
    zoneId: 'zone-a',
    ipAddress: '192.168.42.11',
    assetType: 'PLC / Flow Controller',
    manufacturer: 'Siemens S7-1500',
    firmware: 'v2.9.4 (EOL advisory)',
    businessFunction:
      'Validates inlet pressure before gas enters Tier-1 valve assembly — failure risks uncontrolled flow events.',
    financialImpactPerHour: 185000,
    vulnerabilities: [
      {
        id: 'vuln-001',
        cve: 'CVE-2022-38465',
        title: 'S7comm authentication bypass on legacy firmware',
        severity: 'high',
        discoveredAt: '2025-11-14',
        status: 'open',
      },
      {
        id: 'vuln-002',
        title: 'Default engineering credentials on HMI gateway',
        severity: 'medium',
        discoveredAt: '2026-01-08',
        status: 'mitigated',
      },
    ],
    ragContextSnippet:
      'Asset KB §4.2.1: IP 192.168.42.11 maps to Gas Regulator Testing Rig #3 (Zone A). Tier-1 safety boundary. Modbus holding registers 40001–40012 control inlet solenoids. Unauthorized writes correlate with prior incident INC-2024-089 ($2.1M downtime).',
  },
  {
    id: 'asset-plc-valve-ctrl',
    name: 'PLC Valve Controller — Line 4',
    zoneId: 'zone-b',
    ipAddress: '10.20.88.47',
    assetType: 'Industrial PLC',
    manufacturer: 'Allen-Bradley ControlLogix 5580',
    firmware: 'v33.011',
    businessFunction:
      'Orchestrates pneumatic valve sequencing for 340 units/hour assembly throughput.',
    financialImpactPerHour: 420000,
    vulnerabilities: [
      {
        id: 'vuln-003',
        cve: 'CVE-2023-3595',
        title: 'CIP stack buffer overflow — remote code execution',
        severity: 'critical',
        discoveredAt: '2026-02-22',
        status: 'open',
      },
      {
        id: 'vuln-004',
        title: 'Flat network route from IT VLAN 120 without MFA',
        severity: 'high',
        discoveredAt: '2026-03-01',
        status: 'open',
      },
    ],
    ragContextSnippet:
      'Asset KB §7.1.4: IP 10.20.88.47 is PLC Valve Controller Line 4 (Zone B). Connected to IT subnet via misconfigured firewall rule FW-OT-07. Last pen-test flagged unauthorized config attempts as top residual risk ($4.2M/hr exposure).',
  },
  {
    id: 'asset-scada-historian',
    name: 'SCADA Historian Cluster Node 2',
    zoneId: 'zone-b',
    ipAddress: '10.20.88.102',
    assetType: 'SCADA / Historian',
    manufacturer: 'AVEVA PI System',
    firmware: '2023 R2 SP1',
    businessFunction:
      'Stores 90-day OT telemetry used for compliance audits and predictive maintenance models.',
    financialImpactPerHour: 95000,
    vulnerabilities: [
      {
        id: 'vuln-005',
        title: 'Unsigned PI plugin loaded from engineering share',
        severity: 'medium',
        discoveredAt: '2026-04-10',
        status: 'accepted',
      },
    ],
    ragContextSnippet:
      'Asset KB §7.3.2: IP 10.20.88.102 — SCADA Historian Node 2. Aggregates Modbus tags from Zone B PLCs. Compromise enables long-horizon process manipulation without immediate trip signals.',
  },
  {
    id: 'asset-jump-host',
    name: 'OT Jump Host — Engineering DMZ',
    zoneId: 'zone-c',
    ipAddress: '172.16.50.8',
    assetType: 'Windows Jump Server',
    manufacturer: 'Microsoft Server 2022',
    firmware: 'Build 20348.3692',
    businessFunction:
      'Sole approved path for vendor remote support into OT enclaves; MFA enforced since Q4 2025.',
    financialImpactPerHour: 65000,
    vulnerabilities: [
      {
        id: 'vuln-006',
        cve: 'CVE-2025-21418',
        title: 'RDP credential relay via NTLM downgrade',
        severity: 'high',
        discoveredAt: '2026-05-18',
        status: 'open',
      },
    ],
    ragContextSnippet:
      'Asset KB §2.8.0: IP 172.16.50.8 is OT Jump Host in DMZ. Bridge between IT Office Network (Zone C) and OT segments. Lateral movement from this host has been root cause in 3 of 5 tabletop scenarios.',
  },
  {
    id: 'asset-chiller-plc',
    name: 'Chiller Bank PLC — Building 7',
    zoneId: 'zone-d',
    ipAddress: '192.168.60.33',
    assetType: 'BACnet Controller',
    manufacturer: 'Johnson Controls FX-80',
    firmware: 'v11.2',
    businessFunction:
      'Maintains process cooling for weld stations; thermal excursion triggers automatic line halt.',
    financialImpactPerHour: 78000,
    vulnerabilities: [],
    ragContextSnippet:
      'Asset KB §9.1.1: IP 192.168.60.33 — Chiller Bank PLC. BACnet device ID 44012. Non-critical alone but cascading failure can idle Zone B within 18 minutes.',
  },
];

export const INITIAL_ALERTS: TranslatedAlert[] = [
  {
    id: 'alert-seed-001',
    zoneId: 'zone-b',
    zoneName: 'Zone B',
    severity: 'high',
    title: 'Anomalous Modbus Write Frequency',
    message:
      '[Zone B] High: Repeated write commands to holding register 40217 on PLC Valve Controller — Line 4 from engineering workstation outside maintenance window.',
    assetId: 'asset-plc-valve-ctrl',
    assetName: 'PLC Valve Controller — Line 4',
    sourceIp: '172.16.50.8',
    protocol: 'Modbus TCP / 502',
    timestamp: new Date(Date.now() - 1000 * 60 * 47).toISOString(),
    financialExposure: 420000,
    ragContextSnippet:
      'Asset KB §7.1.4: Holding register 40217 controls emergency vent solenoid. Writes outside CMMS ticket #M-44821 are classified as suspicious.',
    rawLogId: 'seed',
    indicators: ['10.20.88.47', 'Modbus TCP', 'FC16 Write Multiple Registers'],
  },
];

export const INITIAL_METRICS: DashboardMetrics = {
  securityPostureScore: 78,
  securityGrade: 'B+',
  activeAnomalies: 1,
  protectedAssets: 93,
  financialRiskExposure: 420000,
};

export const RAW_LOG_SAMPLES: RawLogEntry[] = [
  {
    id: 'raw-wazuh-001',
    label: 'Wazuh — S7comm Anomaly',
    source: 'Wazuh SIEM',
    description:
      'Malformed S7comm PDU targeting gas intake PLC with brute-force job enumeration.',
    rawContent: `{"timestamp":"2026-06-24T14:32:11.447Z","agent":{"id":"1042","name":"ot-edge-sensor-03"},"rule":{"id":"100311","level":12,"description":"OT Protocol Anomaly: Siemens S7comm brute-force job enumeration","groups":["ot","ics","siemens"]},"data":{"srcip":"192.168.42.99","dstip":"192.168.42.11","dstport":102,"protocol":"S7comm","action":"connection_attempt","payload_hex":"3201000008000000000000000000ff040001"},"location":"/var/log/ot-tap/s7comm.log"}`,
    indicators: {
      ips: ['192.168.42.99', '192.168.42.11'],
      protocols: ['S7comm', 'ISO-TSAP'],
      signatures: ['OT Protocol Anomaly: S7comm brute-force'],
      ports: [102],
    },
    mappedAssetId: 'asset-gas-rig-3',
    translation: {
      severity: 'critical',
      title: 'Unauthorized S7comm Enumeration on Gas Intake PLC',
      message:
        '[Zone A] Critical: External host attempted S7comm job enumeration against Gas Regulator Testing Rig #3 — potential precursor to unauthorized process manipulation on Tier-1 gas intake.',
      financialExposure: 185000,
      ragContextSnippet:
        'Asset KB §4.2.1: IP 192.168.42.11 maps to Gas Regulator Testing Rig #3 (Zone A). Tier-1 safety boundary. Modbus holding registers 40001–40012 control inlet solenoids. Unauthorized writes correlate with prior incident INC-2024-089 ($2.1M downtime).',
    },
  },
  {
    id: 'raw-nmap-002',
    label: 'Nmap — Modbus Port Scan',
    source: 'Network TAP / Zeek',
    description:
      'Aggressive TCP SYN scan targeting Modbus 502 across OT subnet from compromised IT host.',
    rawContent: `Jun 24 14:41:03 ot-edge-sensor-03 zeek[8821]: NOTICE: Nmap::Aggressive_Scan detected
  src=172.16.50.8 dst=10.20.88.0/24 proto=tcp ports=502,44818,20000,47808
  duration=4.2s rate=1240pps flags=S|F flags_seen=S,SF,FA
  note="Host 172.16.50.8 performed SYN scan on Modbus (502) and CIP (44818) — cross-zone reconnaissance"
  community_id=1:abc883f92011d4e6`,
    indicators: {
      ips: ['172.16.50.8', '10.20.88.47', '10.20.88.102'],
      protocols: ['Modbus TCP', 'EtherNet/IP', 'OPC-UA'],
      signatures: ['Nmap::Aggressive_Scan', 'OT Port Sweep'],
      ports: [502, 44818, 20000, 47808],
    },
    mappedAssetId: 'asset-plc-valve-ctrl',
    translation: {
      severity: 'critical',
      title: 'Unauthorized configuration attempt on PLC Valve Controller via compromised IT subnet',
      message:
        '[Zone B] Critical: Unauthorized configuration attempt on PLC Valve Controller via compromised IT subnet. Jump host 172.16.50.8 performed aggressive Modbus/CIP port scan — indicative of lateral movement from Zone C into Tier-1 production controllers.',
      financialExposure: 420000,
      ragContextSnippet:
        'Asset KB §7.1.4: IP 10.20.88.47 is PLC Valve Controller Line 4 (Zone B). Connected to IT subnet via misconfigured firewall rule FW-OT-07. Last pen-test flagged unauthorized config attempts as top residual risk ($4.2M/hr exposure).',
    },
  },
  {
    id: 'raw-suricata-003',
    label: 'Suricata — ICS Signature Match',
    source: 'Suricata IDS',
    description:
      'ET SCADA rule match: Modbus function code 16 flood from non-engineering host.',
    rawContent: `06/24/2026-14:55:22.118899  [**] [1:2200078:4] ET SCADA Modbus Unauthorized Write Command [**]
  [Classification: Attempted Administrator Privilege Gain] [Priority: 1]
  {TCP} 172.16.50.8:49822 -> 10.20.88.47:502
  Modbus TCP Length: 12
  Unit ID: 1  Function Code: 16 (Write Multiple Registers)
  Reference: /register/40217  Quantity: 4
  Payload: 00 0a 00 04 08 00 64 00 c8 00 00 00 ff`,
    indicators: {
      ips: ['172.16.50.8', '10.20.88.47'],
      protocols: ['Modbus TCP'],
      signatures: ['ET SCADA Modbus Unauthorized Write Command'],
      ports: [502],
    },
    mappedAssetId: 'asset-plc-valve-ctrl',
    translation: {
      severity: 'critical',
      title: 'Live Modbus FC16 Write to Emergency Vent Register',
      message:
        '[Zone B] Critical: Suricata detected unauthorized Modbus write (FC16) to register 40217 on PLC Valve Controller — Line 4. Source traced to OT Jump Host, matching active lateral movement playbook.',
      financialExposure: 420000,
      ragContextSnippet:
        'Asset KB §7.1.4: Holding register 40217 controls emergency vent solenoid. Writes outside CMMS ticket #M-44821 are classified as suspicious.',
    },
  },
  {
    id: 'raw-syslog-004',
    label: 'Syslog — BACnet Who-Is Flood',
    source: 'BACnet Gateway',
    description:
      'Abnormal BACnet Who-Is broadcast storm targeting cooling infrastructure controllers.',
    rawContent: `<134>1 2026-06-24T15:08:44.002Z bacnet-gw-02 bacnet - - - BTL_ERR: Who-Is storm
  src_mac=00:1a:2b:3c:4d:5e src_ip=192.168.60.99 vlan=60
  dst=192.168.60.255:47808 device_range=44000-44100 rate=850/sec
  anomaly_score=0.94 label=RECON_BACNET_DEVICE_DISCOVERY`,
    indicators: {
      ips: ['192.168.60.99', '192.168.60.33'],
      protocols: ['BACnet/IP'],
      signatures: ['RECON_BACNET_DEVICE_DISCOVERY', 'Who-Is storm'],
      ports: [47808],
    },
    mappedAssetId: 'asset-chiller-plc',
    translation: {
      severity: 'medium',
      title: 'BACnet Reconnaissance Against Cooling Controllers',
      message:
        '[Zone D] Medium: BACnet Who-Is flood detected on utilities VLAN — possible device discovery preceding chiller setpoint manipulation. Chiller Bank PLC may be targeted within 18-minute cascade window to Zone B.',
      financialExposure: 78000,
      ragContextSnippet:
        'Asset KB §9.1.1: IP 192.168.60.33 — Chiller Bank PLC. BACnet device ID 44012. Non-critical alone but cascading failure can idle Zone B within 18 minutes.',
    },
  },
];

export function getAssetById(assetId: string): AssetProfile | undefined {
  return ASSET_KNOWLEDGE_BASE.find((a) => a.id === assetId);
}

export function getZoneById(zoneId: string): FacilityZone | undefined {
  return INITIAL_ZONES.find((z) => z.id === zoneId);
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(0)}K`;
  }
  return `$${value.toLocaleString()}`;
}

export function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}
