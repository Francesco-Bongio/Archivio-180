import type {
  BarrelShape,
  DartSetup,
  FilterState,
  GripStyle,
  NationMeta,
  Player,
} from '../types/darts';

export const BARREL_SHAPE_LABELS: Record<BarrelShape, string> = {
  straight: 'Dritto',
  torpedo: 'Siluro',
  bomb: 'Bomba',
  tapered: 'Rastremato',
  scalloped: 'Scalloped (sagomato)',
};

export const GRIP_STYLE_LABELS: Record<GripStyle, string> = {
  ringed: 'Anellato',
  knurled: 'Zigrinato (Knurled)',
  micro: 'Micro-grip',
  pixel: 'Pixel Grip',
  'smooth-rear': 'Coda liscia',
  'dual-cut': 'Doppio taglio',
};

export const DEFAULT_FILTERS: FilterState = {
  search: '',
  nationality: 'ALL',
  brand: 'ALL',
  mainSponsor: 'ALL',
  barrelShape: 'ALL',
  gripStyle: 'ALL',
  status: 'ALL',
  weightRange: 'ALL',
  sortBy: 'worldTitles',
  groupByNation: true,
};

export function getPrimaryDart(player: Player): DartSetup {
  return player.darts.find((d) => d.isCurrent) ?? player.darts[0];
}

export function getCurrentDartWeight(player: Player): number {
  return getPrimaryDart(player).weightGrams;
}

export function canonicalizeBrandOrSponsor(name: string): string {
  const cleaned = name
    .replace(/\(.*?\)/g, '')
    .replace(/[’‘]/g, "'")
    .trim();
  const lower = cleaned.toLowerCase();
  if (
    lower === "bull's de" ||
    lower === "bull's nl" ||
    lower === "bull's germany" ||
    lower === "bull's darts" ||
    lower === "bull's"
  ) {
    return "Bull's";
  }
  if (lower === 'unicorn darts' || lower === 'unicorn') return 'Unicorn';
  if (lower === 'winmau darts' || lower === 'winmau') return 'Winmau';
  if (lower === 'harrows darts' || lower === 'harrows') return 'Harrows';
  if (lower === 'loxley darts' || lower === 'loxley') return 'Loxley';
  if (lower === 'mission darts' || lower === 'mission') return 'Mission Darts';
  if (lower === 'red dragon darts' || lower === 'red dragon') return 'Red Dragon';
  if (lower === 'shot darts' || lower === 'shot') return 'Shot Darts';
  if (lower === 'target darts' || lower === 'target japan' || lower === 'target') return 'Target Darts';
  if (lower === 'cosmo darts' || lower === 'cosmo') return 'Cosmo Darts';
  if (lower === 'datadart' || lower === 'data dart') return 'DataDart';
  if (lower === 'trinidad') return 'TRiNiDAD';
  if (lower === 'beazd' || lower === 'beazd darts') return 'Beazd Darts';
  return cleaned;
}

export function parseMainSponsorsList(player: Player): string[] {
  return player.sponsors.mainSponsor
    .split('/')
    .map((s) => canonicalizeBrandOrSponsor(s))
    .filter(Boolean);
}

export function getUniqueMainSponsors(players: Player[]): string[] {
  const sponsors = new Set<string>();
  for (const player of players) {
    for (const s of parseMainSponsorsList(player)) {
      sponsors.add(s);
    }
  }
  return Array.from(sponsors).sort((a, b) => a.localeCompare(b, 'it'));
}

export function matchesWeightRange(
  weightGrams: number,
  range: FilterState['weightRange'],
): boolean {
  if (range === 'ALL') return true;
  if (range === 'light') return weightGrams <= 21.5;
  if (range === 'medium') return weightGrams > 21.5 && weightGrams <= 23.5;
  return weightGrams >= 24;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function playerMatchesSearch(player: Player, rawQuery: string): boolean {
  const query = normalize(rawQuery.trim());
  if (!query) return true;

  const haystack = [
    player.fullName,
    player.nickname,
    player.nationalityName,
    player.nationalityCode,
    player.city,
    player.walkout.songTitle,
    player.walkout.artist,
    player.sponsors.dartManufacturer,
    player.sponsors.mainSponsor,
    ...player.sponsors.otherSponsors,
    ...player.sponsors.pastManufacturers,
    ...player.majorTitles.map((t) => `${t.title} ${t.years}`),
    ...player.darts.map(
      (d) =>
        `${d.brand} ${d.model} ${d.weightGrams}g ${d.shape} ${BARREL_SHAPE_LABELS[d.shape]} ${d.grip} ${GRIP_STYLE_LABELS[d.grip]}`,
    ),
    ...player.jerseys.map((j) => `${j.label} ${j.description}`),
  ]
    .join(' ')
    .toLowerCase();

  return normalize(haystack).includes(query);
}

export function filterAndSortPlayers(
  players: Player[],
  filters: FilterState,
): Player[] {
  const filtered = players.filter((player) => {
    const primaryDart = getPrimaryDart(player);

    if (filters.nationality !== 'ALL' && player.nationalityCode !== filters.nationality) {
      return false;
    }
    if (filters.status !== 'ALL' && player.status !== filters.status) {
      return false;
    }
    if (
      filters.brand !== 'ALL' &&
      canonicalizeBrandOrSponsor(player.sponsors.dartManufacturer).toLowerCase() !==
        canonicalizeBrandOrSponsor(filters.brand).toLowerCase()
    ) {
      return false;
    }
    if (filters.mainSponsor !== 'ALL') {
      const target = normalize(filters.mainSponsor);
      const sponsors = parseMainSponsorsList(player).map(normalize);
      if (!sponsors.some((s) => s === target || s.includes(target))) {
        return false;
      }
    }
    if (filters.barrelShape !== 'ALL' && primaryDart.shape !== filters.barrelShape) {
      return false;
    }
    if (filters.gripStyle !== 'ALL' && primaryDart.grip !== filters.gripStyle) {
      return false;
    }
    if (!matchesWeightRange(primaryDart.weightGrams, filters.weightRange)) {
      return false;
    }
    return playerMatchesSearch(player, filters.search);
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (filters.sortBy) {
      case 'name':
        return a.fullName.localeCompare(b.fullName, 'it');
      case 'nationality': {
        const cmp = a.nationalityName.localeCompare(b.nationalityName, 'it');
        if (cmp !== 0) return cmp;
        return a.fullName.localeCompare(b.fullName, 'it');
      }
      case 'sponsor': {
        const sa = parseMainSponsorsList(a)[0] ?? a.sponsors.mainSponsor;
        const sb = parseMainSponsorsList(b)[0] ?? b.sponsors.mainSponsor;
        const cmp = sa.localeCompare(sb, 'it');
        if (cmp !== 0) return cmp;
        return a.fullName.localeCompare(b.fullName, 'it');
      }
      case 'ranking': {
        const ra = a.currentRanking ?? 999;
        const rb = b.currentRanking ?? 999;
        if (ra !== rb) return ra - rb;
        return b.worldTitlesCount - a.worldTitlesCount;
      }
      case 'worldTitles':
        if (b.worldTitlesCount !== a.worldTitlesCount) {
          return b.worldTitlesCount - a.worldTitlesCount;
        }
        if (b.majorTitlesCount !== a.majorTitlesCount) {
          return b.majorTitlesCount - a.majorTitlesCount;
        }
        return (a.currentRanking ?? 999) - (b.currentRanking ?? 999);
      case 'weightAsc':
        return getCurrentDartWeight(a) - getCurrentDartWeight(b);
      case 'weightDesc':
        return getCurrentDartWeight(b) - getCurrentDartWeight(a);
      case 'average':
        return b.highestTvAverage - a.highestTvAverage;
      default:
        return 0;
    }
  });

  return sorted;
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.search.trim()) count += 1;
  if (filters.nationality !== 'ALL') count += 1;
  if (filters.brand !== 'ALL') count += 1;
  if (filters.mainSponsor !== 'ALL') count += 1;
  if (filters.barrelShape !== 'ALL') count += 1;
  if (filters.gripStyle !== 'ALL') count += 1;
  if (filters.status !== 'ALL') count += 1;
  if (filters.weightRange !== 'ALL') count += 1;
  return count;
}

export interface NationGroup {
  nation: NationMeta;
  players: Player[];
  worldTitles: number;
}

export function groupPlayersByNationality(
  players: Player[],
  nations: NationMeta[],
): NationGroup[] {
  const byCode = new Map<string, Player[]>();
  for (const player of players) {
    const existing = byCode.get(player.nationalityCode) ?? [];
    existing.push(player);
    byCode.set(player.nationalityCode, existing);
  }

  const groups: NationGroup[] = [];
  for (const nation of nations) {
    const list = byCode.get(nation.code);
    if (list && list.length > 0) {
      groups.push({
        nation,
        players: list,
        worldTitles: list.reduce((sum, p) => sum + p.worldTitlesCount, 0),
      });
    }
  }

  return groups.sort((a, b) => {
    if (b.players.length !== a.players.length) {
      return b.players.length - a.players.length;
    }
    return a.nation.name.localeCompare(b.nation.name, 'it');
  });
}

export interface NationStat extends NationMeta {
  playerCount: number;
  activeCount: number;
  legendCount: number;
  totalWorldTitles: number;
  totalMajorTitles: number;
  totalNineDarters: number;
  averageDartWeight: number;
  topPlayers: Player[];
}

export function getNationStats(
  players: Player[],
  nations: NationMeta[],
): NationStat[] {
  return nations
    .map((nation) => {
      const list = players.filter((p) => p.nationalityCode === nation.code);
      const weights = list.map((p) => getCurrentDartWeight(p));
      const averageDartWeight =
        weights.length > 0
          ? Number((weights.reduce((acc, v) => acc + v, 0) / weights.length).toFixed(1))
          : 0;
      const topPlayers = [...list].sort((a, b) => {
        if (b.worldTitlesCount !== a.worldTitlesCount) return b.worldTitlesCount - a.worldTitlesCount;
        return b.majorTitlesCount - a.majorTitlesCount;
      });
      return {
        ...nation,
        playerCount: list.length,
        activeCount: list.filter((p) => p.status === 'active').length,
        legendCount: list.filter((p) => p.status === 'legend').length,
        totalWorldTitles: list.reduce((acc, p) => acc + p.worldTitlesCount, 0),
        totalMajorTitles: list.reduce((acc, p) => acc + p.majorTitlesCount, 0),
        totalNineDarters: list.reduce((acc, p) => acc + p.tvNineDarters, 0),
        averageDartWeight,
        topPlayers: topPlayers.slice(0, 3),
      };
    })
    .filter((stat) => stat.playerCount > 0)
    .sort((a, b) => {
      if (b.totalWorldTitles !== a.totalWorldTitles) return b.totalWorldTitles - a.totalWorldTitles;
      return b.playerCount - a.playerCount;
    });
}

export function getUniqueBrands(players: Player[]): string[] {
  const brands = new Set<string>();
  for (const player of players) {
    brands.add(canonicalizeBrandOrSponsor(player.sponsors.dartManufacturer));
  }
  return Array.from(brands).sort((a, b) => a.localeCompare(b, 'it'));
}

export interface ArchiveSummary {
  totalPlayers: number;
  totalNations: number;
  totalDartSetups: number;
  totalWorldTitles: number;
  totalNineDarters: number;
  averageWeight: number;
  averageThreeDartPeak: number;
}

export function computeArchiveSummary(players: Player[]): ArchiveSummary {
  const nations = new Set(players.map((p) => p.nationalityCode));
  const totalDartSetups = players.reduce((acc, p) => acc + p.darts.length, 0);
  const totalWorldTitles = players.reduce((acc, p) => acc + p.worldTitlesCount, 0);
  const totalNineDarters = players.reduce((acc, p) => acc + p.tvNineDarters, 0);
  const weightSum = players.reduce((acc, p) => acc + getCurrentDartWeight(p), 0);
  const avgSum = players.reduce((acc, p) => acc + p.highestTvAverage, 0);
  return {
    totalPlayers: players.length,
    totalNations: nations.size,
    totalDartSetups,
    totalWorldTitles,
    totalNineDarters,
    averageWeight: players.length ? Number((weightSum / players.length).toFixed(1)) : 0,
    averageThreeDartPeak: players.length ? Number((avgSum / players.length).toFixed(2)) : 0,
  };
}

export interface PlayerCareerBenchmark {
  archiveAveragePeak: number;
  averageDeltaVsArchive: number;
  averageRankPosition: number;
  weightDeltaVsArchive: number;
  listedTitlesWonCount: number;
}

export function getPlayerCareerBenchmark(
  player: Player,
  allPlayers: Player[],
): PlayerCareerBenchmark {
  const summary = computeArchiveSummary(allPlayers);
  const sortedByAvg = [...allPlayers].sort((a, b) => b.highestTvAverage - a.highestTvAverage);
  const rankIdx = sortedByAvg.findIndex((p) => p.id === player.id);
  const listedTitlesWonCount = player.majorTitles.reduce((acc, t) => acc + t.count, 0);
  return {
    archiveAveragePeak: summary.averageThreeDartPeak,
    averageDeltaVsArchive: Number(
      (player.highestTvAverage - summary.averageThreeDartPeak).toFixed(2),
    ),
    averageRankPosition: rankIdx >= 0 ? rankIdx + 1 : allPlayers.length,
    weightDeltaVsArchive: Number(
      (getCurrentDartWeight(player) - summary.averageWeight).toFixed(1),
    ),
    listedTitlesWonCount,
  };
}

export function formatWeight(weightGrams: number): string {
  return Number.isInteger(weightGrams) ? `${weightGrams} g` : `${weightGrams.toFixed(1)} g`;
}

const ITALIAN_MONTHS = [
  'gennaio',
  'febbraio',
  'marzo',
  'aprile',
  'maggio',
  'giugno',
  'luglio',
  'agosto',
  'settembre',
  'ottobre',
  'novembre',
  'dicembre',
];

export function formatItalianDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return dateStr;
  const [year, month, day] = parts;
  return `${day} ${ITALIAN_MONTHS[month - 1] ?? ''} ${year}`;
}

export function calculateAge(birthDate: string, endDate?: string): number {
  const [by, bm, bd] = birthDate.split('-').map(Number);
  const ref = endDate ? new Date(endDate) : new Date(2026, 11, 20);
  let age = ref.getFullYear() - by;
  const mDiff = ref.getMonth() + 1 - bm;
  if (mDiff < 0 || (mDiff === 0 && ref.getDate() < bd)) {
    age -= 1;
  }
  return Math.max(0, age);
}

export function toggleFavoriteId(favorites: string[], id: string): string[] {
  if (favorites.includes(id)) {
    return favorites.filter((item) => item !== id);
  }
  return [...favorites, id];
}

export interface ComparisonDelta {
  weightDelta: number;
  lengthDelta: number;
  diameterDelta: number;
  worldTitlesDelta: number;
  majorTitlesDelta: number;
  nineDartersDelta: number;
  averageDelta: number;
}

export function comparePlayersSpec(a: Player, b: Player): ComparisonDelta {
  const dartA = getPrimaryDart(a);
  const dartB = getPrimaryDart(b);
  return {
    weightDelta: Number((dartA.weightGrams - dartB.weightGrams).toFixed(1)),
    lengthDelta: Number((dartA.lengthMm - dartB.lengthMm).toFixed(1)),
    diameterDelta: Number((dartA.diameterMm - dartB.diameterMm).toFixed(2)),
    worldTitlesDelta: a.worldTitlesCount - b.worldTitlesCount,
    majorTitlesDelta: a.majorTitlesCount - b.majorTitlesCount,
    nineDartersDelta: a.tvNineDarters - b.tvNineDarters,
    averageDelta: Number((a.highestTvAverage - b.highestTvAverage).toFixed(2)),
  };
}
