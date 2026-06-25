# The Invisible Threat: OT/IT Security Translator

Executive cybersecurity dashboard that translates raw OT/IT threat telemetry into business-readable security intelligence — powered by a simulated multi-step agentic RAG pipeline.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Demo Flow (for judges)

1. **Executive Dashboard** — Review posture score, facility zones, and translated alert stream.
2. **Log Translator** (sidebar) — Click **Inject** on any raw log (Wazuh, Nmap, Suricata, Syslog).
3. Watch the **4-step agent pipeline**: Extract → RAG → Translate → Dashboard Update.
4. Click any **zone** or **alert** to open the asset drawer with vulnerability history and RAG context.

## Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- Lucide React icons
- Fully client-side mock — no API keys required

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx          # Enterprise nav layout
│   ├── Header.tsx           # Top bar with search & notifications
│   ├── MetricsGrid.tsx      # Business risk KPI cards
│   ├── FacilityMap.tsx      # Manufacturing zone topology
│   ├── AlertTable.tsx       # Translated alert stream
│   ├── LogSimulator.tsx     # Raw log injection + agent stepper
│   └── AssetDrawer.tsx      # Zone/alert detail panel
├── data/
│   └── mockLogs.ts          # Raw logs + RAG knowledge base
├── types/
│   └── index.ts             # Shared TypeScript types
└── App.tsx                  # State orchestration
```
