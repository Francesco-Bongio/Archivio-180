export type BarrelShape = 'straight' | 'torpedo' | 'bomb' | 'scalloped' | 'tapered';
export type GripStyle = 'ringed' | 'knurled' | 'micro' | 'pixel' | 'smooth-rear' | 'dual-cut';
export type JerseyPattern =
  | 'solid'
  | 'side-panels'
  | 'diagonal-sash'
  | 'flames'
  | 'tartan'
  | 'stripes'
  | 'chevrons'
  | 'gradient-wave'
  | 'collar-trim'
  | 'wings';

export type PlayerStatus = 'active' | 'legend';
export type ThrowingHand = 'Destra' | 'Sinistra';
export type ViewMode = 'players' | 'nations' | 'tournaments' | 'compare' | 'favorites';

export interface DartSetup {
  id: string;
  period: string;
  isCurrent: boolean;
  brand: string;
  model: string;
  weightGrams: number;
  otherWeightsUsed?: string;
  tungstenPct: number;
  lengthMm: number;
  diameterMm: number;
  shape: BarrelShape;
  grip: GripStyle;
  barrelColor: string;
  accentColor: string;
  pointType: string;
  shaft: string;
  shaftColor: string;
  flight: string;
  flightColor: string;
  flightSecondaryColor?: string;
  notes: string;
}

export interface JerseySpec {
  id: string;
  era: string;
  label: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  collarColor: string;
  pattern: JerseyPattern;
  backText: string;
  chestMark?: string;
  description: string;
}

export interface WalkoutInfo {
  songTitle: string;
  artist: string;
  year?: number;
  previousSongs?: string[];
  stageNote: string;
}

export interface PlayerSponsors {
  dartManufacturer: string;
  mainSponsor: string;
  otherSponsors: string[];
  pastManufacturers: string[];
}

export interface MajorTitle {
  title: string;
  years: string;
  count: number;
}

export interface Player {
  id: string;
  fullName: string;
  nickname: string;
  nationalityCode: string; // ISO-like code (ENG, NED, SCO, WAL, GER, BEL, AUS, NIR, AUT, POL, IRL, CAN, ITA, USA, JPN)
  nationalityName: string;
  city: string;
  birthDate: string; // YYYY-MM-DD
  deathDate?: string;
  status: PlayerStatus;
  hand: ThrowingHand;
  eraActive: string;
  tourOrg: string; // e.g. "PDC", "PDC / BDO", "BDO / PDC (Ritirato)"
  peakRanking?: string;
  currentRanking?: number | null;
  worldTitlesCount: number;
  majorTitlesCount: number;
  tvNineDarters: number;
  highestTvAverage: number;
  signatureCheckout?: string;
  throwStyleNote: string;
  walkout: WalkoutInfo;
  sponsors: PlayerSponsors;
  jerseys: JerseySpec[];
  darts: DartSetup[]; // First entry with isCurrent=true, rest historical
  majorTitles: MajorTitle[];
  bio: string;
  curiosities: string[];
  accentTheme: string; // Single refined accent for dossier monogram/stripe
}

export interface NationMeta {
  code: string;
  name: string;
  englishName: string;
  colors: string[]; // Horizontal or vertical flag stripe representation
  orientation: 'horizontal' | 'vertical' | 'cross' | 'canton';
  summary: string;
}

export interface FilterState {
  search: string;
  nationality: string; // 'ALL' or code
  brand: string; // 'ALL' or dartManufacturer
  mainSponsor: string; // 'ALL' or mainSponsor token
  barrelShape: 'ALL' | BarrelShape;
  gripStyle: 'ALL' | GripStyle;
  status: 'ALL' | PlayerStatus;
  weightRange: 'ALL' | 'light' | 'medium' | 'heavy'; // light <= 21.5, medium 22-23.5, heavy >= 24
  sortBy:
    | 'ranking'
    | 'name'
    | 'worldTitles'
    | 'weightAsc'
    | 'weightDesc'
    | 'average'
    | 'nationality'
    | 'sponsor';
  groupByNation: boolean;
}
