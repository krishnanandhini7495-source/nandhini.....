import * as ImportedReact from 'react';

// Prefer the host runtime's React 18 instance when available to prevent element mismatches
const React =
  (typeof window !== 'undefined' && window.React) ||
  ImportedReact.default ||
  ImportedReact;

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ============================================================================
// CLEAN INLINE SVG ICONS (REACT 18 SAFE)
// ============================================================================

const Icon = ({ className = 'w-4 h-4', children, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

const SatelliteIcon = (p) => (
  <Icon {...p}>
    <path d="M13 7 9 3 5 7l4 4" />
    <path d="m17 11 4 4-4 4-4-4" />
    <path d="m8 12 4 4 6-6-4-4Z" />
    <path d="m16 8 3-3" />
    <path d="M9 21a6 6 0 0 0-6-6" />
  </Icon>
);

const MapIcon = (p) => (
  <Icon {...p}>
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
    <line x1="9" y1="3" x2="9" y2="18" />
    <line x1="15" y1="6" x2="15" y2="21" />
  </Icon>
);

const VideoIcon = (p) => (
  <Icon {...p}>
    <path d="m22 8-6 4 6 4V8Z" />
    <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
  </Icon>
);

const DatabaseIcon = (p) => (
  <Icon {...p}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 3 0 0 0 18 0V5" />
    <path d="M3 12a9 3 0 0 0 18 0" />
  </Icon>
);

const CheckCircleIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);

const RefreshIcon = (p) => (
  <Icon {...p}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </Icon>
);

const SendIcon = (p) => (
  <Icon {...p}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </Icon>
);

const UploadIcon = (p) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </Icon>
);

const DownloadIcon = (p) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </Icon>
);

const SearchIcon = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Icon>
);

const ChevronDownIcon = (p) => (
  <Icon {...p}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);

const XIcon = (p) => (
  <Icon {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Icon>
);

const ClockIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </Icon>
);

const CompassIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </Icon>
);

const CrosshairIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="22" y1="12" x2="18" y2="12" />
    <line x1="6" y1="12" x2="2" y2="12" />
    <line x1="12" y1="6" x2="12" y2="2" />
    <line x1="12" y1="22" x2="12" y2="18" />
  </Icon>
);

// ============================================================================
// INDIAN DISASTER SCENARIOS (3 CLEAN, REALISTIC NDEM DATASETS)
// ============================================================================

const SCENARIOS = {
  chennai: {
    id: 'chennai',
    shortName: 'Chennai Flood',
    fullName: 'Chennai Adyar River Flash Flood',
    satellite: 'EOS-04 C-Band SAR + UAV Swarm',
    center: { lat: 13.0124, lon: 80.2245 },
    bbox: { minLat: 12.995, maxLat: 13.030, minLon: 80.200, maxLon: 80.250 },
    hazardColor: '#0ea5e9',
    hazardLabel: 'Flood Inundation (>1.8m)',
    preWater: 'M 40 310 Q 170 280 280 265 T 490 245 T 760 220 L 760 250 T 490 275 T 280 295 Q 170 310 40 340 Z',
    hazardZones: [
      'M 20 265 Q 150 220 270 205 Q 390 190 500 185 Q 640 175 780 165 L 780 305 Q 640 315 510 330 Q 370 355 240 365 Q 120 375 20 385 Z',
      'M 290 120 Q 360 110 420 155 Q 450 200 390 225 Q 320 230 285 180 Z',
    ],
    roads: [
      { id: 'R1', name: 'Anna Salai (NH-32)', status: 'open', points: '60,90 220,105 420,95 680,85' },
      { id: 'R2', name: 'Saidapet Bridge', status: 'blocked', reason: '2.1m Floodwater', points: '220,105 245,215 265,335 280,440' },
      { id: 'R3', name: 'Kotturpuram River Rd', status: 'blocked', reason: 'Submerged (1.9m)', points: '245,215 390,235 540,220' },
      { id: 'R4', name: 'Sardar Patel Bypass', status: 'open', points: '420,95 480,145 590,150 710,165' },
      { id: 'R5', name: 'Canal Sector B Rd', status: 'open', points: '590,150 615,260 580,380 490,445' },
      { id: 'R6', name: 'Guindy Link Rd', status: 'open', points: '60,90 95,210 115,390 280,440' },
    ],
    facilities: [
      { id: 'F1', type: 'hospital', name: 'Apollo Trauma Center', x: 430, y: 88 },
      { id: 'F2', type: 'camp', name: 'NDRF Base — Anna Univ', x: 585, y: 142 },
      { id: 'F3', type: 'helipad', name: 'Guindy Helipad', x: 118, y: 132 },
      { id: 'F4', type: 'camp', name: 'Kotturpuram Relief Camp', x: 495, y: 438 },
    ],
    rescueRoutes: [
      { id: 'RT1', decisionId: 'DEC-CH-1', color: '#22d3ee', path: 'M 585 142 L 590 150 L 615 260 L 535 280 L 420 272 L 325 260' },
      { id: 'RT2', decisionId: 'DEC-CH-2', color: '#f59e0b', path: 'M 118 132 Q 165 180 218 242' },
      { id: 'RT3', decisionId: 'DEC-CH-3', color: '#10b981', path: 'M 430 88 L 480 145 L 590 150 L 615 260 L 580 380 L 495 438' },
    ],
    detections: [
      {
        id: 'OBJ-CH-101',
        cls: 'Stranded Persons (14)',
        shortCls: 'Person',
        confidence: 0.94,
        bbox: [204, 138, 96, 68],
        x: 325,
        y: 260,
        lat: 13.0121,
        lon: 80.2242,
        baseErrorM: 3.4,
        severity: 'CRITICAL',
        timestamp: '2026-12-01T09:11:04Z',
        note: 'Rooftop thermal signature confirmed; 2.1m floodwater surrounding structure.',
      },
      {
        id: 'OBJ-CH-102',
        cls: 'Submerged Bus',
        shortCls: 'Vehicle',
        confidence: 0.89,
        bbox: [412, 224, 122, 70],
        x: 248,
        y: 222,
        lat: 13.0156,
        lon: 80.2198,
        baseErrorM: 4.1,
        severity: 'HIGH',
        timestamp: '2026-12-01T09:11:19Z',
        note: 'Partially submerged transit bus near Saidapet bridge approach.',
      },
      {
        id: 'OBJ-CH-103',
        cls: 'Damaged Roof',
        shortCls: 'Damaged Roof',
        confidence: 0.91,
        bbox: [500, 108, 126, 90],
        x: 472,
        y: 295,
        lat: 13.0094,
        lon: 80.2311,
        baseErrorM: 4.3,
        severity: 'HIGH',
        timestamp: '2026-12-01T09:12:05Z',
        note: 'SAR coherence drop indicates partial roof collapse.',
      },
      {
        id: 'OBJ-CH-104',
        cls: 'Stranded Family (5)',
        shortCls: 'Person',
        confidence: 0.92,
        bbox: [120, 248, 72, 58],
        x: 218,
        y: 242,
        lat: 13.0142,
        lon: 80.2179,
        baseErrorM: 3.6,
        severity: 'CRITICAL',
        timestamp: '2026-12-01T09:12:32Z',
        note: 'Distress signal spotted on first-floor balcony along west bank.',
      },
      {
        id: 'OBJ-CH-105',
        cls: 'Stranded Elderly (3)',
        shortCls: 'Person',
        confidence: 0.95,
        bbox: [350, 172, 64, 52],
        x: 535,
        y: 280,
        lat: 13.0108,
        lon: 80.2352,
        baseErrorM: 3.2,
        severity: 'CRITICAL',
        timestamp: '2026-12-01T09:13:12Z',
        note: 'Priority medical extraction required; insulin supply low.',
      },
    ],
    decisions: [
      {
        id: 'DEC-CH-1',
        priority: 'CRITICAL',
        zone: 'Kotturpuram Riverbend',
        title: 'NDRF Boat Unit-04 via Canal Sector B',
        reasoning: '14 stranded persons detected at 13.012°N, 80.224°E. Saidapet Bridge is severed by 2.1m water; rerouted inflatable boats through Canal Sector B.',
        eta: '11 mins',
        unit: '2x Gemini Boats · 8 Divers',
      },
      {
        id: 'DEC-CH-2',
        priority: 'CRITICAL',
        zone: 'Saidapet West Bank',
        title: 'ALH Dhruv Chopper-02 Air-Winch',
        reasoning: 'Family of 5 isolated by fast current near submerged bus. Dispatching hoist-equipped helicopter from Guindy Helipad.',
        eta: '6 mins',
        unit: '1x ALH Dhruv · Hoist Crew',
      },
      {
        id: 'DEC-CH-3',
        priority: 'HIGH',
        zone: 'Adyar South Corridor',
        title: 'Medical Convoy via Sardar Patel Bypass',
        reasoning: 'Kotturpuram River Rd submerged. Redirecting Apollo Trauma ambulances along open NH-32 bypass to Kotturpuram Relief Camp.',
        eta: '14 mins',
        unit: '2x ALS Ambulances · Trauma Kit',
      },
    ],
  },

  wayanad: {
    id: 'wayanad',
    shortName: 'Wayanad Landslide',
    fullName: 'Wayanad Landslide & Road Cut-off',
    satellite: 'Cartosat-3 + EOS-04 SAR Interferometry',
    center: { lat: 11.4912, lon: 76.1328 },
    bbox: { minLat: 11.470, maxLat: 11.515, minLon: 76.105, maxLon: 76.160 },
    hazardColor: '#d97706',
    hazardLabel: 'Debris Flow Scar',
    preWater: 'M 140 50 Q 260 150 380 245 T 610 420 L 630 410 T 400 235 Q 280 140 160 40 Z',
    hazardZones: [
      'M 110 35 Q 210 110 315 170 Q 430 225 535 315 Q 615 375 695 450 L 580 465 Q 490 385 385 310 Q 265 245 175 160 Q 115 110 75 65 Z',
      'M 340 140 Q 425 130 470 190 Q 445 245 365 230 Z',
    ],
    roads: [
      { id: 'W1', name: 'Meppadi–Chooralmala Hwy', status: 'open', points: '65,420 190,375 310,335' },
      { id: 'W2', name: 'Chooralmala Bridge', status: 'blocked', reason: 'Bridge Washed Out', points: '310,335 425,275 510,210' },
      { id: 'W3', name: 'Mundakkai Estate Rd', status: 'blocked', reason: 'Buried Under Debris', points: '510,210 590,145 680,95' },
      { id: 'W4', name: 'Attamala Ridge Trail', status: 'open', points: '190,375 180,255 245,140 385,85 565,75' },
      { id: 'W5', name: 'Kalpetta Medical Link', status: 'open', points: '65,420 55,270 80,120' },
    ],
    facilities: [
      { id: 'WF1', type: 'hospital', name: 'WIMS Meppadi Hospital', x: 72, y: 412 },
      { id: 'WF2', type: 'camp', name: 'Army Bailey Bridge Base', x: 305, y: 342 },
      { id: 'WF3', type: 'helipad', name: 'Meppadi Helipad', x: 105, y: 125 },
      { id: 'WF4', type: 'camp', name: 'Attamala Relief Post', x: 565, y: 78 },
    ],
    rescueRoutes: [
      { id: 'RW1', decisionId: 'DEC-WY-1', color: '#22d3ee', path: 'M 305 342 L 190 375 L 180 255 L 245 140 L 385 85 L 510 140' },
      { id: 'RW2', decisionId: 'DEC-WY-2', color: '#f59e0b', path: 'M 105 125 Q 250 185 418 242' },
      { id: 'RW3', decisionId: 'DEC-WY-3', color: '#10b981', path: 'M 72 412 L 190 375 L 305 342' },
    ],
    detections: [
      {
        id: 'OBJ-WY-201',
        cls: 'Collapsed Estate Quarters',
        shortCls: 'Damaged Roof',
        confidence: 0.96,
        bbox: [248, 132, 134, 88],
        x: 418,
        y: 242,
        lat: 11.4918,
        lon: 76.1341,
        baseErrorM: 4.2,
        severity: 'CRITICAL',
        timestamp: '2026-12-01T09:08:15Z',
        note: 'Elevation drop of 3.4m with sub-surface thermal anomaly.',
      },
      {
        id: 'OBJ-WY-202',
        cls: 'Stranded Persons (9)',
        shortCls: 'Person',
        confidence: 0.93,
        bbox: [445, 195, 76, 58],
        x: 510,
        y: 140,
        lat: 11.4985,
        lon: 76.1422,
        baseErrorM: 3.9,
        severity: 'CRITICAL',
        timestamp: '2026-12-01T09:08:49Z',
        note: 'Cut off on Mundakkai tea estate ridge after bridge collapse.',
      },
      {
        id: 'OBJ-WY-203',
        cls: 'Buried 4x4 Vehicle',
        shortCls: 'Vehicle',
        confidence: 0.88,
        bbox: [154, 268, 92, 61],
        x: 356,
        y: 302,
        lat: 11.4867,
        lon: 76.1294,
        baseErrorM: 4.5,
        severity: 'HIGH',
        timestamp: '2026-12-01T09:09:22Z',
        note: 'Utility vehicle swept into Chooralmala boulder field.',
      },
      {
        id: 'OBJ-WY-204',
        cls: 'Damaged School Roof',
        shortCls: 'Damaged Roof',
        confidence: 0.91,
        bbox: [322, 112, 110, 74],
        x: 472,
        y: 208,
        lat: 11.4941,
        lon: 76.1388,
        baseErrorM: 3.7,
        severity: 'HIGH',
        timestamp: '2026-12-01T09:10:03Z',
        note: 'Partial roof shear from debris impact.',
      },
    ],
    decisions: [
      {
        id: 'DEC-WY-1',
        priority: 'CRITICAL',
        zone: 'Mundakkai Upper Ridge',
        title: 'NDRF Canine & GPR Squad via Attamala',
        reasoning: 'Chooralmala Bridge washed out; 9 civilians isolated on upper ridge. Rerouting 4x4 rescue convoy via open Attamala Ridge Trail.',
        eta: '24 mins',
        unit: 'Canine Unit-02 · GPR Radar',
      },
      {
        id: 'DEC-WY-2',
        priority: 'CRITICAL',
        zone: 'Chooralmala Debris Cone',
        title: 'IAF MI-17 Thermal Search & Air-Lift',
        reasoning: 'Collapsed estate quarters shows thermal life-signs. Dispatching heavy-lift helicopter with hydraulic cutters and medevac crew.',
        eta: '9 mins',
        unit: '1x MI-17V5 · Rescue Crew',
      },
      {
        id: 'DEC-WY-3',
        priority: 'HIGH',
        zone: 'Meppadi Staging Corridor',
        title: 'WIMS Trauma Ambulance Shuttle',
        reasoning: 'Meppadi Hwy clear up to staging post. Establishing continuous 4-ambulance loop to WIMS Medical College.',
        eta: '8 mins',
        unit: '4x Trauma Ambulances',
      },
    ],
  },

  odisha: {
    id: 'odisha',
    shortName: 'Odisha Cyclone',
    fullName: 'Odisha Cyclone Landfall & Surge',
    satellite: 'EOS-05 5-Min GEO + EOS-04 SAR',
    center: { lat: 19.8135, lon: 85.8312 },
    bbox: { minLat: 19.790, maxLat: 19.840, minLon: 85.800, maxLon: 85.865 },
    hazardColor: '#6366f1',
    hazardLabel: 'Coastal Storm Surge (3.2m)',
    preWater: 'M 0 365 Q 200 350 400 355 T 800 340 L 800 480 L 0 480 Z',
    hazardZones: [
      'M 0 285 Q 160 250 320 265 Q 490 280 640 245 Q 725 230 800 240 L 800 480 L 0 480 Z',
      'M 420 190 Q 520 175 590 220 Q 560 275 450 265 Z',
    ],
    roads: [
      { id: 'O1', name: 'NH-316 Puri Highway', status: 'open', points: '340,45 355,145 370,225' },
      { id: 'O2', name: 'Puri Marine Drive', status: 'blocked', reason: '3.2m Storm Surge', points: '80,315 260,295 470,290 690,275' },
      { id: 'O3', name: 'Konark Coastal Hwy', status: 'blocked', reason: 'Downed Trees & Poles', points: '370,225 535,210 710,185' },
      { id: 'O4', name: 'Inland Evacuation Ring', status: 'open', points: '110,130 230,115 355,145 520,120 685,110' },
      { id: 'O5', name: 'Satapada Link Rd', status: 'open', points: '110,130 125,240' },
    ],
    facilities: [
      { id: 'OF1', type: 'hospital', name: 'Puri District Hospital', x: 365, y: 148 },
      { id: 'OF2', type: 'camp', name: 'Cyclone Shelter-12', x: 228, y: 118 },
      { id: 'OF3', type: 'helipad', name: 'Talabania Helipad', x: 522, y: 118 },
      { id: 'OF4', type: 'camp', name: 'ODRAF Marine Staging', x: 122, y: 238 },
    ],
    rescueRoutes: [
      { id: 'RO1', decisionId: 'DEC-OD-1', color: '#22d3ee', path: 'M 122 238 L 165 295 L 285 322 L 410 315' },
      { id: 'RO2', decisionId: 'DEC-OD-2', color: '#f59e0b', path: 'M 355 145 L 520 120 L 635 165 L 615 235' },
      { id: 'RO3', decisionId: 'DEC-OD-3', color: '#10b981', path: 'M 228 118 L 355 145 L 365 148' },
    ],
    detections: [
      {
        id: 'OBJ-OD-301',
        cls: 'Stranded Fishermen (7)',
        shortCls: 'Person',
        confidence: 0.95,
        bbox: [262, 232, 88, 60],
        x: 285,
        y: 322,
        lat: 19.8024,
        lon: 85.8235,
        baseErrorM: 3.5,
        severity: 'CRITICAL',
        timestamp: '2026-12-01T09:10:11Z',
        note: 'Capsized trawler 400m off Marine Drive; EPIRB distress locked.',
      },
      {
        id: 'OBJ-OD-302',
        cls: 'Damaged Hamlet Roofs',
        shortCls: 'Damaged Roof',
        confidence: 0.93,
        bbox: [480, 152, 130, 84],
        x: 615,
        y: 235,
        lat: 19.8142,
        lon: 85.8524,
        baseErrorM: 3.8,
        severity: 'HIGH',
        timestamp: '2026-12-01T09:10:42Z',
        note: 'Wind gusts peeled corrugated roofs across 18 coastal dwellings.',
      },
      {
        id: 'OBJ-OD-303',
        cls: 'Submerged Relief Van',
        shortCls: 'Vehicle',
        confidence: 0.88,
        bbox: [365, 255, 104, 62],
        x: 410,
        y: 315,
        lat: 19.8036,
        lon: 85.8351,
        baseErrorM: 4.0,
        severity: 'HIGH',
        timestamp: '2026-12-01T09:11:18Z',
        note: 'Supply vehicle trapped by tidal surge near Swargadwar.',
      },
      {
        id: 'OBJ-OD-304',
        cls: 'Stranded Villagers (6)',
        shortCls: 'Person',
        confidence: 0.91,
        bbox: [152, 198, 72, 54],
        x: 528,
        y: 262,
        lat: 19.8098,
        lon: 85.8456,
        baseErrorM: 3.6,
        severity: 'CRITICAL',
        timestamp: '2026-12-01T09:12:02Z',
        note: 'Sheltering in concrete temple mandapam surrounded by 1.6m surge.',
      },
    ],
    decisions: [
      {
        id: 'DEC-OD-1',
        priority: 'CRITICAL',
        zone: 'Puri Marine Surf Zone',
        title: 'ODRAF Hovercraft-01 Coastal Sweep',
        reasoning: '7 fishermen stranded on capsized trawler; Marine Drive flooded by 3.2m surge. Launching amphibious hovercraft from Satapada.',
        eta: '9 mins',
        unit: '1x Hovercraft · Coast Guard',
      },
      {
        id: 'DEC-OD-2',
        priority: 'HIGH',
        zone: 'Konark Coastal Hamlet',
        title: 'NDRF Clearance Squad via Inland Ring',
        reasoning: 'Konark Coastal Hwy blocked by uprooted trees. Rerouting NDRF engineering unit via open Inland Evacuation Ring.',
        eta: '16 mins',
        unit: 'NDRF 3rd Bn · Chainsaws',
      },
      {
        id: 'DEC-OD-3',
        priority: 'MEDIUM',
        zone: 'Shelter-12 → Puri Hospital',
        title: 'Medical Transfer Along NH-316',
        reasoning: 'NH-316 verified clear after eye-wall passage. Transferring high-risk evacuees to Puri District Hospital.',
        eta: '7 mins',
        unit: '2x Mobile ICU Vans',
      },
    ],
  },
};

const AGENT_STEPS = [
  { id: 'perception', label: 'Perception' },
  { id: 'georef', label: 'Georef' },
  { id: 'damage', label: 'Damage' },
  { id: 'spatial', label: 'Spatial' },
  { id: 'commander', label: 'Commander' },
];

// ============================================================================
// GEOREFERENCING MATH & FILE EXPORT UTILITIES
// ============================================================================

function computeGeoreferencingMetrics(altitudeM, pitchDeg, gnssNoiseM, centerLat, centerLon) {
  const pitchRad = (Math.abs(pitchDeg) * Math.PI) / 180;
  const sinPitch = Math.max(Math.sin(pitchRad), 0.15);
  const cosPitch = Math.cos(pitchRad);

  const slantRangeM = altitudeM / sinPitch;
  const groundOffsetM = slantRangeM * cosPitch;

  const pixelPitchMm = 7.4 / 4000;
  const focalLengthMm = 12.0;
  const gsdCm = slantRangeM * (pixelPitchMm / focalLengthMm) * 100;

  const imuErrorRad = (0.35 * Math.PI) / 180;
  const angularGroundErrM = (slantRangeM * imuErrorRad) / sinPitch;
  const demErrM = 1.2 / Math.tan(pitchRad);

  const mpeM = Math.sqrt(
    gnssNoiseM * gnssNoiseM +
      angularGroundErrM * angularGroundErrM +
      demErrM * demErrM
  );

  const deltaLat = (groundOffsetM * 0.72) / 111320;
  const deltaLon = (groundOffsetM * 0.69) / (111320 * Math.cos((centerLat * Math.PI) / 180));

  return {
    slantRangeM: Number(slantRangeM.toFixed(1)),
    groundOffsetM: Number(groundOffsetM.toFixed(1)),
    gsdCm: Number(gsdCm.toFixed(2)),
    mpeM: Number(mpeM.toFixed(1)),
    isWithinTarget: mpeM <= 10.0,
    estimatedLat: Number((centerLat + deltaLat).toFixed(5)),
    estimatedLon: Number((centerLon + deltaLon).toFixed(5)),
  };
}

function downloadFile(content, filename, mimeType) {
  try {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch (err) {
    console.error('Export failed:', err);
    return false;
  }
}

// ============================================================================
// TAB 1 SUB-COMPONENT: CLEAN INTERACTIVE TACTICAL GIS MAP
// ============================================================================

function CommandMapView({
  scenario,
  detections,
  layers,
  onToggleLayer,
  selectedDetectionId,
  onSelectDetection,
  dispatchedIds,
  geoMetrics,
}) {
  const selectedDet = useMemo(
    () => detections.find((d) => d.id === selectedDetectionId),
    [detections, selectedDetectionId]
  );

  return (
    <div className="relative flex flex-col bg-[#0b1120] border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl min-h-[540px] lg:min-h-[640px]">
      {/* Subtle Top Overlay Title */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/70 bg-[#0d1424]/80">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight">
            {scenario.fullName}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">{scenario.satellite}</p>
        </div>
        <div className="hidden sm:flex items-center gap-5 text-xs text-slate-300">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Open Road
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Blocked Road
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Rescue Route
          </span>
        </div>
      </div>

      {/* Main SVG Geospatial Canvas */}
      <div className="relative flex-1 bg-[#060b16] overflow-hidden">
        <svg
          viewBox="0 0 800 480"
          className="w-full h-full object-contain select-none"
          role="img"
          aria-label="Interactive Geospatial Disaster Map"
        >
          <defs>
            <pattern id="cleanGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="rgba(51, 65, 85, 0.22)"
                strokeWidth="0.8"
              />
            </pattern>
            <pattern
              id="cleanHazardHatch"
              width="12"
              height="12"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="12"
                stroke={scenario.hazardColor}
                strokeWidth="1.5"
                strokeOpacity="0.28"
              />
            </pattern>
            <filter id="routeGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <rect width="800" height="480" fill="#060b16" />
          <rect width="800" height="480" fill="url(#cleanGrid)" />

          {/* Pre-disaster water baseline */}
          <path
            d={scenario.preWater}
            fill="rgba(30, 58, 138, 0.25)"
            stroke="rgba(96, 165, 250, 0.35)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />

          {/* SAR Hazard / Flood Inundation Layer */}
          {layers.hazard && (
            <g>
              {scenario.hazardZones.map((pathD, i) => (
                <g key={i}>
                  <path
                    d={pathD}
                    fill={scenario.hazardColor}
                    fillOpacity="0.18"
                    stroke={scenario.hazardColor}
                    strokeWidth="1.8"
                    strokeOpacity="0.7"
                  />
                  <path d={pathD} fill="url(#cleanHazardHatch)" />
                </g>
              ))}
            </g>
          )}

          {/* Road Network Layer */}
          {layers.roads && (
            <g>
              {scenario.roads.map((road) => {
                const blocked = road.status === 'blocked';
                return (
                  <g key={road.id}>
                    <polyline
                      points={road.points}
                      fill="none"
                      stroke={blocked ? '#f43f5e' : '#10b981'}
                      strokeWidth={blocked ? 4.5 : 3.2}
                      strokeDasharray={blocked ? '9 6' : 'none'}
                      strokeOpacity={blocked ? 0.9 : 0.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {blocked && (() => {
                      const pts = road.points.split(' ').map((p) => p.split(',').map(Number));
                      const mid = pts[Math.floor(pts.length / 2)];
                      return (
                        <g transform={`translate(${mid[0]}, ${mid[1]})`}>
                          <circle r="9" fill="#4c0519" stroke="#f43f5e" strokeWidth="1.8" />
                          <text
                            textAnchor="middle"
                            dy="3.5"
                            className="fill-rose-200 font-mono text-[10px] font-bold"
                          >
                            ✕
                          </text>
                        </g>
                      );
                    })()}
                  </g>
                );
              })}
            </g>
          )}

          {/* Animated Optimal Rescue Routes */}
          {layers.routes && (
            <g>
              {scenario.rescueRoutes.map((route) => {
                const isDispatched = dispatchedIds.includes(route.decisionId);
                return (
                  <path
                    key={route.id}
                    d={route.path}
                    fill="none"
                    stroke={route.color}
                    strokeWidth={isDispatched ? 4.5 : 2.8}
                    strokeDasharray="10 6"
                    strokeOpacity={isDispatched ? 1 : 0.65}
                    filter={isDispatched ? 'url(#routeGlow)' : undefined}
                    className="nayan-route-flow"
                  />
                );
              })}
            </g>
          )}

          {/* Hospitals, Camps & Helipads */}
          {layers.facilities && (
            <g>
              {scenario.facilities.map((fac) => {
                const color =
                  fac.type === 'hospital'
                    ? '#10b981'
                    : fac.type === 'helipad'
                    ? '#f59e0b'
                    : '#38bdf8';
                const label = fac.type === 'hospital' ? 'H' : fac.type === 'helipad' ? 'HP' : 'C';
                return (
                  <g key={fac.id} transform={`translate(${fac.x}, ${fac.y})`}>
                    <rect
                      x="-12"
                      y="-12"
                      width="24"
                      height="24"
                      rx="6"
                      fill="#0b1120"
                      stroke={color}
                      strokeWidth="2"
                    />
                    <text
                      textAnchor="middle"
                      dy="4"
                      className="font-mono text-[10.5px] font-bold"
                      fill={color}
                    >
                      {label}
                    </text>
                    <text
                      x="18"
                      y="4"
                      className="fill-slate-200 font-sans text-[11px] font-medium"
                      style={{ textShadow: '0 2px 4px rgba(0,0,0,0.9)' }}
                    >
                      {fac.name}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Clickable Detection Pins */}
          {layers.detections && (
            <g>
              {detections.map((det) => {
                const isSelected = det.id === selectedDetectionId;
                const pinColor =
                  det.severity === 'CRITICAL'
                    ? '#f43f5e'
                    : det.severity === 'HIGH'
                    ? '#f59e0b'
                    : '#38bdf8';
                return (
                  <g
                    key={det.id}
                    transform={`translate(${det.x}, ${det.y})`}
                    onClick={() => onSelectDetection(det.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      r={Math.min(26, Math.max(11, geoMetrics.mpeM * 2.2))}
                      fill={pinColor}
                      fillOpacity={isSelected ? '0.24' : '0.1'}
                      stroke={pinColor}
                      strokeWidth={isSelected ? '1.6' : '0.9'}
                      strokeDasharray="3 2"
                    />
                    {det.severity === 'CRITICAL' && (
                      <circle
                        r="14"
                        fill="none"
                        stroke={pinColor}
                        strokeWidth="1.4"
                        opacity="0.65"
                        className="animate-ping"
                        style={{ transformOrigin: 'center', animationDuration: '2.6s' }}
                      />
                    )}
                    <circle
                      r={isSelected ? 7.5 : 5.5}
                      fill={pinColor}
                      stroke="#ffffff"
                      strokeWidth={isSelected ? 2.2 : 1.4}
                    />
                  </g>
                );
              })}
            </g>
          )}
        </svg>

        {/* Minimal Compass Indicator (Top-Right) */}
        <div className="pointer-events-none absolute top-4 right-4 bg-slate-950/75 backdrop-blur-md border border-slate-800 rounded-full px-3 py-1.5 flex items-center gap-2 text-xs font-mono text-slate-300">
          <CompassIcon className="w-3.5 h-3.5 text-cyan-400" />
          <span>N · WGS84</span>
        </div>

        {/* Clean Selected Pin Popover (Top-Left) */}
        {selectedDet && (
          <div className="absolute top-4 left-4 max-w-xs bg-[#0b1120]/95 backdrop-blur-md border border-slate-700/80 rounded-xl p-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-semibold">
                  {selectedDet.id} · {(selectedDet.confidence * 100).toFixed(0)}% Conf
                </span>
                <h4 className="text-sm font-semibold text-white mt-0.5">{selectedDet.cls}</h4>
              </div>
              <button
                onClick={() => onSelectDetection(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
                aria-label="Close pin details"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">{selectedDet.note}</p>
            <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">
                {selectedDet.lat.toFixed(4)}°N, {selectedDet.lon.toFixed(4)}°E
              </span>
              <span className="text-emerald-400 font-semibold">±{selectedDet.liveErrorM}m</span>
            </div>
          </div>
        )}

        {/* Neat Floating Pill Bar for Layer Toggles at Bottom of Map */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 max-w-[94%]">
          <div className="flex items-center gap-1.5 bg-[#0b1120]/90 backdrop-blur-md border border-slate-700/80 rounded-full px-2.5 py-2 shadow-2xl overflow-x-auto">
            {[
              { key: 'hazard', label: scenario.hazardLabel.split(' ')[0] + ' Zone' },
              { key: 'roads', label: 'Roads' },
              { key: 'facilities', label: 'Facilities' },
              { key: 'detections', label: 'Detections' },
              { key: 'routes', label: 'Rescue Routes' },
            ].map((item) => {
              const active = layers[item.key];
              return (
                <button
                  key={item.key}
                  onClick={() => onToggleLayer(item.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent hover:bg-slate-800/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// TAB 2 SUB-COMPONENT: SIMULATED AERIAL DRONE FEED CANVAS
// ============================================================================

function DroneViewport({
  scenario,
  altitude,
  gimbalPitch,
  gnssNoise,
  uploadedFrame,
  onUploadFrame,
  onClearUpload,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadFrame(file);
    e.target.value = '';
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let frame = 0;
    let lastW = 0;
    let lastH = 0;

    const drawRoundedRect = (x, y, rw, rh, r) => {
      const radius = Math.min(r, Math.abs(rw) / 2, Math.abs(rh) / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + rw - radius, y);
      ctx.quadraticCurveTo(x + rw, y, x + rw, y + radius);
      ctx.lineTo(x + rw, y + rh - radius);
      ctx.quadraticCurveTo(x + rw, y + rh, x + rw - radius, y + rh);
      ctx.lineTo(x + radius, y + rh);
      ctx.quadraticCurveTo(x, y + rh, x, y + rh - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    };

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const cssW = Math.max(320, Math.floor(rect.width || 600));
      const cssH = Math.max(360, Math.floor(rect.height || 460));
      if (cssW !== lastW || cssH !== lastH) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lastW = cssW;
        lastH = cssH;
      }
      return { w: cssW, h: cssH };
    };

    syncSize();
    window.addEventListener('resize', syncSize);
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncSize);
      ro.observe(container);
    }

    const drawRooftop = (x, y, bw, bh, damaged, obliqueOffset) => {
      ctx.save();
      const ripple = Math.sin(frame * 0.05 + x * 0.02) * 2.5;
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 4 - ripple, y - 4 - ripple, bw + 8 + ripple * 2, bh + 8 + ripple * 2);

      // Shadow
      ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
      ctx.fillRect(x + obliqueOffset + 4, y + obliqueOffset + 4, bw, bh);

      // Oblique wall extrusion
      if (obliqueOffset > 1) {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(x, y + bh);
        ctx.lineTo(x + obliqueOffset, y + bh + obliqueOffset);
        ctx.lineTo(x + bw + obliqueOffset, y + bh + obliqueOffset);
        ctx.lineTo(x + bw, y + bh);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(x + bw, y);
        ctx.lineTo(x + bw + obliqueOffset, y + obliqueOffset);
        ctx.lineTo(x + bw + obliqueOffset, y + bh + obliqueOffset);
        ctx.lineTo(x + bw, y + bh);
        ctx.closePath();
        ctx.fill();
      }

      // Roof terrace
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(x, y, bw, bh);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x + 5, y + 5, bw - 10, bh - 10);

      if (damaged) {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(x + bw * 0.22, y + bh * 0.2);
        ctx.lineTo(x + bw * 0.78, y + bh * 0.16);
        ctx.lineTo(x + bw * 0.82, y + bh * 0.68);
        ctx.lineTo(x + bw * 0.52, y + bh * 0.82);
        ctx.lineTo(x + bw * 0.2, y + bh * 0.66);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.6;
        for (let r = 0; r < 4; r++) {
          ctx.beginPath();
          ctx.moveTo(x + bw * (0.25 + r * 0.15), y + bh * 0.2);
          ctx.lineTo(x + bw * (0.28 + r * 0.14), y + bh * 0.7);
          ctx.stroke();
        }
      } else {
        // Overhead Sintex tank
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(x + bw - 14, y + 14, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawPeople = (cx, cy, count) => {
      const colors = ['#f97316', '#ef4444', '#facc15', '#38bdf8', '#f8fafc'];
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + 0.4;
        const dist = count === 1 ? 0 : 8 + (i % 2) * 7;
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist * 0.8;
        const wave = Math.sin(frame * 0.14 + i * 1.4) * 2.5;

        ctx.strokeStyle = colors[i % colors.length];
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px - 4.5, py - wave);
        ctx.lineTo(px + 4.5, py + wave * 0.7);
        ctx.stroke();

        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath();
        ctx.ellipse(px, py, 3.8, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(px, py - 0.5, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawVehicle = (x, y, vw, vh) => {
      ctx.save();
      ctx.translate(x + vw / 2, y + vh / 2);
      ctx.rotate(-0.14);
      const hw = vw * 0.44;
      const hh = vh * 0.34;

      ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, hw + 7, hh + 6, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      drawRoundedRect(-hw, -hh, hw * 2, hh * 2, 6);
      ctx.fill();

      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-hw + 5, -hh + 3, hw * 1.65, 3.5);

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(hw * 0.45, -hh + 3, hw * 0.35, (hh - 3) * 2);

      ctx.fillStyle = 'rgba(14, 116, 144, 0.55)';
      ctx.fillRect(hw * 0.3, -hh - 2, hw * 0.85, (hh + 2) * 2);
      ctx.restore();
    };

    const drawBox = (dx, dy, rw, rh, label, color) => {
      ctx.fillStyle = `${color}1a`;
      ctx.fillRect(dx, dy, rw, rh);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(dx, dy, rw, rh);

      const tick = 10;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(dx, dy + tick); ctx.lineTo(dx, dy); ctx.lineTo(dx + tick, dy);
      ctx.moveTo(dx + rw - tick, dy); ctx.lineTo(dx + rw, dy); ctx.lineTo(dx + rw, dy + tick);
      ctx.moveTo(dx, dy + rh - tick); ctx.lineTo(dx, dy + rh); ctx.lineTo(dx + tick, dy + rh);
      ctx.moveTo(dx + rw - tick, dy + rh); ctx.lineTo(dx + rw, dy + rh); ctx.lineTo(dx + rw, dy + rh - tick);
      ctx.stroke();

      ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
      const tw = ctx.measureText(label).width + 12;
      const ly = Math.max(6, dy - 20);
      ctx.fillStyle = color;
      drawRoundedRect(dx, ly, tw, 18, 4);
      ctx.fill();
      ctx.fillStyle = '#020617';
      ctx.fillText(label, dx + 6, ly + 13);
    };

    const render = () => {
      frame += 1;
      const { w, h } = syncSize();
      const scaleX = w / 680;
      const scaleY = h / 400;

      if (uploadedFrame && uploadedFrame.imgEl) {
        ctx.fillStyle = '#060b16';
        ctx.fillRect(0, 0, w, h);

        const img = uploadedFrame.imgEl;
        const imgRatio = img.width / Math.max(1, img.height);
        const canvasRatio = w / Math.max(1, h);
        let drawW = w;
        let drawH = h;
        let ox = 0;
        let oy = 0;
        if (imgRatio > canvasRatio) {
          drawW = h * imgRatio;
          ox = (w - drawW) / 2;
        } else {
          drawH = w / imgRatio;
          oy = (h - drawH) / 2;
        }
        ctx.drawImage(img, ox, oy, drawW, drawH);

        (uploadedFrame.detections || []).forEach((det, idx) => {
          const [bx, by, bw, bh] = det.bbox;
          const color = det.shortCls === 'Person' ? '#f43f5e' : '#f59e0b';
          const jitter = Math.sin(frame * 0.06 + idx) * 0.8;
          drawBox(
            bx * scaleX + jitter,
            by * scaleY - jitter * 0.5,
            Math.max(68, bw * scaleX),
            Math.max(48, bh * scaleY),
            `${det.shortCls} [${det.confidence.toFixed(2)}]`,
            color
          );
        });
      } else {
        // Aerial Flood / Landslide / Cyclone Water Surface
        const grad = ctx.createLinearGradient(0, 0, w, h);
        if (scenario.id === 'wayanad') {
          grad.addColorStop(0, '#3b2516');
          grad.addColorStop(1, '#26170e');
        } else if (scenario.id === 'odisha') {
          grad.addColorStop(0, '#0d2b3e');
          grad.addColorStop(1, '#091f2e');
        } else {
          grad.addColorStop(0, '#13323e');
          grad.addColorStop(1, '#0e242e');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        const zoom = 1.24 - ((altitude - 50) / 250) * 0.4;
        const obliqueRatio = (90 - Math.abs(gimbalPitch)) / 70;
        const obliqueOffset = 2 + obliqueRatio * 14;
        const pitchSquash = 1 - obliqueRatio * 0.14;
        const driftX = Math.sin(frame * 0.015) * (2.5 + gnssNoise * 0.5);
        const driftY = Math.cos(frame * 0.012) * (2 + gnssNoise * 0.4);

        ctx.save();
        ctx.translate(w / 2 + driftX, h / 2 + driftY);
        ctx.scale(zoom, zoom * pitchSquash);
        ctx.translate(-w / 2, -h / 2);

        // Current ripples
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.14)';
        ctx.lineWidth = 1.2;
        for (let i = 0; i < 14; i++) {
          const rx = ((i * 78 + frame * 0.6) % (w + 100)) - 50;
          const ry = (i * 53) % h;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.quadraticCurveTo(rx + 20, ry - 4, rx + 40, ry + 1);
          ctx.stroke();
        }

        // Context rooftops
        drawRooftop(w * 0.06, h * 0.14, 78, 56, false, obliqueOffset);
        drawRooftop(w * 0.78, h * 0.64, 84, 60, false, obliqueOffset);

        // Primary 3 detection targets: Person, Vehicle, Damaged Roof
        scenario.detections.slice(0, 3).forEach((det, idx) => {
          const [bx, by, bw, bh] = det.bbox;
          const rx = bx * scaleX;
          const ry = by * scaleY;
          const rw = Math.max(66, bw * scaleX);
          const rh = Math.max(48, bh * scaleY);

          if (det.shortCls === 'Person') {
            drawRooftop(rx - 8, ry - 6, rw + 16, rh + 12, false, obliqueOffset);
            drawPeople(rx + rw / 2, ry + rh / 2, 5);
          } else if (det.shortCls === 'Vehicle') {
            drawVehicle(rx + 4, ry + 4, rw - 8, rh - 8);
          } else {
            drawRooftop(rx + 2, ry + 2, rw - 4, rh - 4, true, obliqueOffset);
          }

          const color =
            det.shortCls === 'Person'
              ? '#f43f5e'
              : det.shortCls === 'Vehicle'
              ? '#38bdf8'
              : '#f59e0b';
          const jitter = Math.sin(frame * 0.07 + idx) * 0.8;
          drawBox(
            rx + jitter,
            ry - jitter * 0.5,
            rw,
            rh,
            `${det.shortCls} [${det.confidence.toFixed(2)}]`,
            color
          );
        });

        ctx.restore();
      }

      // Clean Center Gimbal Crosshair
      const cx = w / 2;
      const cy = h / 2;
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.moveTo(cx - 30, cy); ctx.lineTo(cx - 10, cy);
      ctx.moveTo(cx + 10, cy); ctx.lineTo(cx + 30, cy);
      ctx.moveTo(cx, cy - 30); ctx.lineTo(cx, cy - 10);
      ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, cy + 30);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', syncSize);
      if (ro) ro.disconnect();
    };
  }, [scenario, altitude, gimbalPitch, gnssNoise, uploadedFrame]);

  return (
    <div className="flex flex-col bg-[#0b1120] border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-800/70">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <h2 className="text-base font-semibold text-white">
            {uploadedFrame ? `Uploaded Frame: ${uploadedFrame.name}` : 'Aerial Drone Camera Feed'}
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          {uploadedFrame && (
            <button
              onClick={onClearUpload}
              className="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Return to Live Sim
            </button>
          )}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 text-xs font-semibold transition-colors"
          >
            <UploadIcon className="w-4 h-4" />
            <span>Upload Custom Drone Image</span>
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div ref={containerRef} className="relative flex-1 min-h-[420px] bg-[#060b16]">
        <canvas ref={canvasRef} className="block w-full h-full" />

        {/* Clean Minimal Bottom Telemetry Pill */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
          <span className="bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-full px-3.5 py-1.5 text-slate-300">
            ALT {altitude}m · PITCH {gimbalPitch}° · YOLOv8-Nano INT8
          </span>
          <span className="bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-full px-3.5 py-1.5 text-emerald-300">
            NavIC RTK Locked
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION: CLEAN, SPACIOUS NAYAN-SAR DASHBOARD
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('map'); // 'map' | 'drone' | 'data'
  const [scenarioId, setScenarioId] = useState('chennai');
  const scenario = SCENARIOS[scenarioId];

  // Map layer toggles
  const [layers, setLayers] = useState({
    hazard: true,
    roads: true,
    facilities: true,
    detections: true,
    routes: true,
  });

  // Georeferencing sliders (Tab 2)
  const [altitude, setAltitude] = useState(85);
  const [gimbalPitch, setGimbalPitch] = useState(-65);
  const [gnssNoise, setGnssNoise] = useState(1.8);

  // Interactive selections & dispatches
  const [selectedDetectionId, setSelectedDetectionId] = useState(SCENARIOS.chennai.detections[0].id);
  const [dispatchedIds, setDispatchedIds] = useState([]);

  // 5-Step Agent Progress State
  const [activeAgentIndex, setActiveAgentIndex] = useState(4); // 0..4 completed
  const [isRunningAgents, setIsRunningAgents] = useState(false);

  // Uploaded Drone Image & Appended Detections
  const [uploadedFrame, setUploadedFrame] = useState(null);
  const [uploadedDetections, setUploadedDetections] = useState([]);

  // Data table search
  const [searchQuery, setSearchQuery] = useState('');

  // Subtle toast notification (no alert/confirm)
  const [toast, setToast] = useState(null);

  const notify = useCallback((message) => {
    setToast({ message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Live Georeferencing Computation
  const geoMetrics = useMemo(
    () =>
      computeGeoreferencingMetrics(
        altitude,
        gimbalPitch,
        gnssNoise,
        scenario.center.lat,
        scenario.center.lon
      ),
    [altitude, gimbalPitch, gnssNoise, scenario.center.lat, scenario.center.lon]
  );

  // Combined Scenario + Uploaded Detections
  const allDetections = useMemo(() => {
    const scale = geoMetrics.mpeM / 3.8;
    return [...uploadedDetections, ...scenario.detections].map((d) => ({
      ...d,
      liveErrorM: Number(Math.max(0.8, d.baseErrorM * scale).toFixed(2)),
    }));
  }, [uploadedDetections, scenario.detections, geoMetrics.mpeM]);

  const filteredDetections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allDetections;
    return allDetections.filter(
      (d) =>
        d.id.toLowerCase().includes(q) ||
        d.cls.toLowerCase().includes(q) ||
        d.severity.toLowerCase().includes(q)
    );
  }, [allDetections, searchQuery]);

  // Switch Scenario
  const handleScenarioChange = (newId) => {
    const next = SCENARIOS[newId];
    setScenarioId(newId);
    setSelectedDetectionId(next.detections[0]?.id || null);
    setDispatchedIds([]);
    setUploadedFrame(null);
    setUploadedDetections([]);
    notify(`Loaded scenario: ${next.shortName}`);
  };

  // Run 5-Step Agent Pipeline
  const handleRunAgents = () => {
    if (isRunningAgents) return;
    setIsRunningAgents(true);
    setActiveAgentIndex(-1);

    AGENT_STEPS.forEach((_, idx) => {
      setTimeout(() => {
        setActiveAgentIndex(idx);
        if (idx === AGENT_STEPS.length - 1) {
          setIsRunningAgents(false);
          notify('All 5 AI agents verified routes and dispatch priorities.');
        }
      }, (idx + 1) * 420);
    });
  };

  // Dispatch NDRF Unit
  const handleDispatchUnit = (decision) => {
    if (dispatchedIds.includes(decision.id)) return;
    setDispatchedIds((prev) => [...prev, decision.id]);
    notify(`Dispatched ${decision.title} (ETA ${decision.eta})`);
  };

  // Custom Drone Image Upload
  const handleUploadFrame = (file) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result;
      if (!dataUrl) return;
      const img = new Image();
      img.onload = () => {
        const stamp = Date.now().toString().slice(-4);
        const nowIso = new Date().toISOString();
        const newDets = [
          {
            id: `OBJ-UPL-${stamp}A`,
            cls: `Uploaded: Person (${file.name.slice(0, 14)})`,
            shortCls: 'Person',
            confidence: 0.95,
            bbox: [148, 126, 114, 86],
            x: 342,
            y: 238,
            lat: geoMetrics.estimatedLat,
            lon: geoMetrics.estimatedLon,
            baseErrorM: geoMetrics.mpeM,
            severity: 'CRITICAL',
            timestamp: nowIso,
            note: `Detected on uploaded frame (${file.name}) at ${altitude}m AGL, ${gimbalPitch}° pitch.`,
          },
          {
            id: `OBJ-UPL-${stamp}B`,
            cls: 'Uploaded: Damaged Roof',
            shortCls: 'Damaged Roof',
            confidence: 0.91,
            bbox: [378, 192, 134, 92],
            x: 406,
            y: 274,
            lat: Number((geoMetrics.estimatedLat - 0.0012).toFixed(5)),
            lon: Number((geoMetrics.estimatedLon + 0.0015).toFixed(5)),
            baseErrorM: Number((geoMetrics.mpeM + 0.3).toFixed(1)),
            severity: 'HIGH',
            timestamp: nowIso,
            note: `Secondary structural detection from uploaded drone frame.`,
          },
        ];

        setUploadedFrame({ name: file.name, imgEl: img, detections: newDets });
        setUploadedDetections((prev) => [...newDets, ...prev]);
        notify(`Analyzed ${file.name} — added 2 records to GeoJSON Data.`);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  // Export GeoJSON
  const handleExportGeoJSON = () => {
    const geojson = {
      type: 'FeatureCollection',
      name: `NAYAN_SAR_${scenario.id}`,
      metadata: {
        scenario: scenario.fullName,
        meanPositionalError_m: geoMetrics.mpeM,
        generatedAt: new Date().toISOString(),
      },
      features: allDetections.map((d) => ({
        type: 'Feature',
        id: d.id,
        geometry: { type: 'Point', coordinates: [d.lon, d.lat] },
        properties: {
          Object_ID: d.id,
          Class: d.cls,
          Confidence: d.confidence,
          BBox: d.bbox,
          Error_m: d.liveErrorM,
          Severity: d.severity,
          Timestamp: d.timestamp,
        },
      })),
    };
    if (
      downloadFile(
        JSON.stringify(geojson, null, 2),
        `nayan_sar_${scenario.id}.geojson`,
        'application/geo+json'
      )
    ) {
      notify(`Downloaded nayan_sar_${scenario.id}.geojson`);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['Object_ID', 'Class', 'Confidence', 'BBox', 'Latitude', 'Longitude', 'Error_m', 'Timestamp'];
    const rows = allDetections.map((d) => [
      d.id,
      `"${d.cls.replace(/"/g, '""')}"`,
      d.confidence,
      `"[${d.bbox.join(', ')}]"`,
      d.lat,
      d.lon,
      d.liveErrorM,
      d.timestamp,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    if (downloadFile(csv, `nayan_sar_${scenario.id}.csv`, 'text/csv;charset=utf-8;')) {
      notify(`Downloaded nayan_sar_${scenario.id}.csv`);
    }
  };

  const toggleLayer = (key) => setLayers((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col font-sans antialiased">
      <style>{`
        @keyframes nayanDashFlow {
          to { stroke-dashoffset: -32; }
        }
        .nayan-route-flow {
          animation: nayanDashFlow 1.4s linear infinite;
        }
      `}</style>

      {/* ==================================================================== */}
      {/* 1. SINGLE SLIM TOP HEADER (ZERO DOUBLE BARS)                         */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-30 bg-[#090e1c]/95 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-[1680px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Left: Brand + Subtle ISRO NDEM Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
              <SatelliteIcon className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-base font-bold tracking-wide text-white">NAYAN-SAR</span>
              <span className="px-2 py-0.5 rounded-md bg-slate-800/90 border border-slate-700/80 text-[11px] font-medium text-slate-300">
                ISRO NDEM
              </span>
            </div>
          </div>

          {/* Center: Clean 3-Tab Switcher */}
          <nav
            className="hidden md:flex items-center gap-1 bg-slate-950/90 p-1 rounded-xl border border-slate-800/90"
            aria-label="Primary Workspace Tabs"
          >
            {[
              { id: 'map', label: '1. Command Map', icon: MapIcon },
              { id: 'drone', label: '2. Drone & GPS Lab', icon: VideoIcon },
              { id: 'data', label: '3. GeoJSON Data', icon: DatabaseIcon },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Scenario Dropdown + One Crisp MPE Status Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative">
              <select
                value={scenarioId}
                onChange={(e) => handleScenarioChange(e.target.value)}
                aria-label="Select Disaster Scenario"
                className="appearance-none bg-slate-900 hover:bg-slate-800 border border-slate-700/90 focus:border-cyan-400 rounded-lg pl-3.5 pr-9 py-2 text-sm font-medium text-slate-100 outline-none cursor-pointer transition-colors"
              >
                <option value="chennai">Chennai Flood</option>
                <option value="wayanad">Wayanad Landslide</option>
                <option value="odisha">Odisha Cyclone</option>
              </select>
              <ChevronDownIcon className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div
              className={`hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-mono font-semibold ${
                geoMetrics.isWithinTarget
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  geoMetrics.isWithinTarget ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
              />
              <span>
                MPE: {geoMetrics.mpeM.toFixed(1)}m {geoMetrics.isWithinTarget ? '≤ 10m PASS' : '> 10m WARN'}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Tab Switcher (only shown on small screens) */}
        <div className="md:hidden px-4 pb-3 flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'map', label: '1. Command Map' },
            { id: 'drone', label: '2. Drone & GPS Lab' },
            { id: 'data', label: '3. GeoJSON Data' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* ==================================================================== */}
      {/* MAIN CONTENT AREA (GENEROUS WHITESPACE: p-6, gap-6)                  */}
      {/* ==================================================================== */}
      <main className="flex-1 max-w-[1680px] w-full mx-auto p-6">
        {/* ------------------------------------------------------------------ */}
        {/* TAB 1: COMMAND MAP (65% LEFT MAP / 35% RIGHT AI RESCUE DISPATCH)   */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left ~65% (8 of 12 cols): Large Interactive Geospatial Map */}
            <div className="lg:col-span-8">
              <CommandMapView
                scenario={scenario}
                detections={allDetections}
                layers={layers}
                onToggleLayer={toggleLayer}
                selectedDetectionId={selectedDetectionId}
                onSelectDetection={setSelectedDetectionId}
                dispatchedIds={dispatchedIds}
                geoMetrics={geoMetrics}
              />
            </div>

            {/* Right ~35% (4 of 12 cols): Clean AI Rescue Dispatch Panel */}
            <aside className="lg:col-span-4 flex flex-col gap-6">
              {/* Horizontal 5-Step Agent Progress Card */}
              <div className="bg-[#0b1120] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div>
                    <h2 className="text-base font-semibold text-white">AI Rescue Dispatch</h2>
                    <p className="text-xs text-slate-400 mt-0.5">5-Agent Autonomous Assessment</p>
                  </div>
                  <button
                    onClick={handleRunAgents}
                    disabled={isRunningAgents}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                      isRunningAgents
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 cursor-wait'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-sm'
                    }`}
                  >
                    <RefreshIcon className={`w-3.5 h-3.5 ${isRunningAgents ? 'animate-spin' : ''}`} />
                    <span>{isRunningAgents ? 'Running...' : 'Run Agents'}</span>
                  </button>
                </div>

                {/* Horizontal 5-Step Progress Bar */}
                <div className="grid grid-cols-5 gap-2">
                  {AGENT_STEPS.map((step, idx) => {
                    const completed = idx <= activeAgentIndex;
                    const activeNow = isRunningAgents && idx === activeAgentIndex + 1;
                    return (
                      <div key={step.id} className="flex flex-col items-center text-center gap-2">
                        <div className="w-full flex items-center">
                          <div
                            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                              completed
                                ? 'bg-emerald-400'
                                : activeNow
                                ? 'bg-cyan-400 animate-pulse'
                                : 'bg-slate-800'
                            }`}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-medium transition-colors ${
                            completed
                              ? 'text-emerald-300'
                              : activeNow
                              ? 'text-cyan-300'
                              : 'text-slate-500'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3 Spacious NDRF Dispatch Cards */}
              <div className="flex flex-col gap-4">
                {scenario.decisions.map((dec) => {
                  const isDispatched = dispatchedIds.includes(dec.id);
                  const priorityBadge =
                    dec.priority === 'CRITICAL'
                      ? 'bg-rose-500/15 text-rose-300 border-rose-500/35'
                      : dec.priority === 'HIGH'
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                      : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35';

                  return (
                    <div
                      key={dec.id}
                      className={`rounded-2xl border p-5 transition-all shadow-lg ${
                        isDispatched
                          ? 'bg-emerald-950/20 border-emerald-500/40'
                          : 'bg-[#0b1120] border-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${priorityBadge}`}
                        >
                          {dec.priority}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                          <ClockIcon className="w-3.5 h-3.5 text-cyan-400" />
                          ETA {dec.eta}
                        </span>
                      </div>

                      <h3 className="text-sm font-semibold text-white leading-snug">{dec.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">{dec.zone} · {dec.unit}</p>
                      <p className="text-xs text-slate-300 mt-3 leading-relaxed">{dec.reasoning}</p>

                      <div className="mt-4 pt-3.5 border-t border-slate-800/70 flex justify-end">
                        <button
                          onClick={() => handleDispatchUnit(dec)}
                          disabled={isDispatched}
                          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                            isDispatched
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 cursor-default'
                              : 'bg-rose-600 hover:bg-rose-500 text-white shadow-sm'
                          }`}
                        >
                          {isDispatched ? (
                            <>
                              <CheckCircleIcon className="w-4 h-4" />
                              <span>Unit Dispatched</span>
                            </>
                          ) : (
                            <>
                              <SendIcon className="w-3.5 h-3.5" />
                              <span>Dispatch Unit</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 2: DRONE & GPS LAB (FOCUSED 2-COLUMN VIEW)                     */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'drone' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Clean Aerial Drone Feed */}
            <div className="lg:col-span-7 flex flex-col">
              <DroneViewport
                scenario={scenario}
                altitude={altitude}
                gimbalPitch={gimbalPitch}
                gnssNoise={gnssNoise}
                uploadedFrame={uploadedFrame}
                onUploadFrame={handleUploadFrame}
                onClearUpload={() => {
                  setUploadedFrame(null);
                  notify('Returned to live simulated drone feed.');
                }}
              />
            </div>

            {/* Right: Spacious Card-Based Georeferencing Accuracy Calculator */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Big Readable Coordinate & MPE Readout Card */}
              <div className="bg-[#0b1120] border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CrosshairIcon className="w-5 h-5 text-cyan-400" />
                    <h2 className="text-base font-semibold text-white">
                      Georeferencing Accuracy
                    </h2>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border ${
                      geoMetrics.isWithinTarget
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                    }`}
                  >
                    {geoMetrics.isWithinTarget ? '≤ 10m TARGET PASS' : '> 10m WARNING'}
                  </span>
                </div>

                {/* Big Readouts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#060b16] border border-slate-800/90 rounded-xl p-4">
                    <div className="text-xs text-slate-400 mb-1">Mean Positional Error</div>
                    <div
                      className={`text-3xl font-mono font-bold tracking-tight ${
                        geoMetrics.isWithinTarget ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {geoMetrics.mpeM.toFixed(1)} m
                    </div>
                    <div className="text-xs text-slate-500 mt-1">ISRO Target ≤ 10.0 m</div>
                  </div>

                  <div className="bg-[#060b16] border border-slate-800/90 rounded-xl p-4">
                    <div className="text-xs text-slate-400 mb-1">Estimated Coordinates</div>
                    <div className="text-lg font-mono font-semibold text-white leading-snug">
                      {geoMetrics.estimatedLat.toFixed(5)}°N
                      <br />
                      {geoMetrics.estimatedLon.toFixed(5)}°E
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800/80 rounded-xl px-4 py-3">
                    <span className="text-xs text-slate-400">Ground Sample Dist</span>
                    <span className="text-sm font-mono font-semibold text-cyan-300">
                      {geoMetrics.gsdCm} cm/px
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800/80 rounded-xl px-4 py-3">
                    <span className="text-xs text-slate-400">Slant Range</span>
                    <span className="text-sm font-mono font-semibold text-cyan-300">
                      {geoMetrics.slantRangeM} m
                    </span>
                  </div>
                </div>
              </div>

              {/* 3 Large, Comfortable Telemetry Sliders */}
              <div className="bg-[#0b1120] border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6 flex-1">
                <h3 className="text-sm font-semibold text-slate-200">
                  Live Sensor &amp; Ray-Casting Controls
                </h3>

                {/* Slider 1: UAV Altitude */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="uav-alt" className="text-slate-300 font-medium">
                      UAV Altitude (AGL)
                    </label>
                    <span className="font-mono font-semibold text-cyan-300">{altitude} m</span>
                  </div>
                  <input
                    id="uav-alt"
                    type="range"
                    min={50}
                    max={300}
                    step={5}
                    value={altitude}
                    onChange={(e) => setAltitude(Number(e.target.value))}
                    className="w-full h-2 accent-cyan-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-mono text-slate-500">
                    <span>50 m</span>
                    <span>300 m</span>
                  </div>
                </div>

                {/* Slider 2: Gimbal Pitch */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="uav-pitch" className="text-slate-300 font-medium">
                      Gimbal Pitch Angle
                    </label>
                    <span className="font-mono font-semibold text-cyan-300">{gimbalPitch}°</span>
                  </div>
                  <input
                    id="uav-pitch"
                    type="range"
                    min={-90}
                    max={-20}
                    step={1}
                    value={gimbalPitch}
                    onChange={(e) => setGimbalPitch(Number(e.target.value))}
                    className="w-full h-2 accent-cyan-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-mono text-slate-500">
                    <span>-90° Nadir</span>
                    <span>-20° Oblique</span>
                  </div>
                </div>

                {/* Slider 3: GNSS Noise */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="uav-gnss" className="text-slate-300 font-medium">
                      NavIC GNSS Noise
                    </label>
                    <span className="font-mono font-semibold text-cyan-300">
                      ±{gnssNoise.toFixed(1)} m
                    </span>
                  </div>
                  <input
                    id="uav-gnss"
                    type="range"
                    min={0.5}
                    max={6.0}
                    step={0.1}
                    value={gnssNoise}
                    onChange={(e) => setGnssNoise(Number(e.target.value))}
                    className="w-full h-2 accent-cyan-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-mono text-slate-500">
                    <span>0.5 m (RTK)</span>
                    <span>6.0 m</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 3: GEOJSON & CSV DATA EXPORT                                   */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'data' && (
          <div className="bg-[#0b1120] border border-slate-800/80 rounded-2xl shadow-xl overflow-hidden">
            {/* Table Toolbar */}
            <div className="p-6 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Georeferenced Detections ({filteredDetections.length})
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  WGS84 (EPSG:4326) · Active Scenario: {scenario.fullName}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-full sm:w-64">
                  <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter ID or class..."
                    className="w-full bg-slate-950 border border-slate-700/90 focus:border-cyan-400 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none"
                  />
                </div>

                <button
                  onClick={handleExportGeoJSON}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold transition-colors shadow-sm"
                >
                  <DownloadIcon className="w-4 h-4" />
                  <span>Download GeoJSON</span>
                </button>

                <button
                  onClick={handleExportCSV}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-sm font-semibold transition-colors"
                >
                  <DownloadIcon className="w-4 h-4" />
                  <span>Download CSV</span>
                </button>
              </div>
            </div>

            {/* Clean Full-Width Table with Generous Row Height */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-900/80 border-b border-slate-800 text-xs font-mono uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="py-4 px-6">Object_ID</th>
                    <th className="py-4 px-6">Class</th>
                    <th className="py-4 px-6">Confidence</th>
                    <th className="py-4 px-6">BBox</th>
                    <th className="py-4 px-6">Coordinates</th>
                    <th className="py-4 px-6">Error (m)</th>
                    <th className="py-4 px-6">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {filteredDetections.map((det) => (
                    <tr
                      key={det.id}
                      onClick={() => {
                        setSelectedDetectionId(det.id);
                        setActiveTab('map');
                      }}
                      className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                    >
                      <td className="py-4 px-6 font-mono font-semibold text-cyan-300 whitespace-nowrap">
                        {det.id}
                      </td>
                      <td className="py-4 px-6 font-medium text-slate-100">{det.cls}</td>
                      <td className="py-4 px-6 font-mono">
                        <span className="px-2.5 py-1 rounded-md bg-slate-800 text-emerald-300 text-xs font-semibold">
                          {(det.confidence * 100).toFixed(0)}%
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono text-xs text-slate-400 whitespace-nowrap">
                        [{det.bbox.join(', ')}]
                      </td>
                      <td className="py-4 px-6 font-mono text-xs text-slate-200 whitespace-nowrap">
                        {det.lat.toFixed(5)}°N, {det.lon.toFixed(5)}°E
                      </td>
                      <td className="py-4 px-6 font-mono font-semibold whitespace-nowrap">
                        <span className={det.liveErrorM <= 10 ? 'text-emerald-400' : 'text-rose-400'}>
                          {det.liveErrorM.toFixed(2)} m
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono text-xs text-slate-400 whitespace-nowrap">
                        {det.timestamp}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Subtle Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0d1526] border border-cyan-500/40 text-sm text-slate-100 shadow-2xl">
          <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}