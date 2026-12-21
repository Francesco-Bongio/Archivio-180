import type { TournamentEdition, TournamentId } from '../data/tournaments';

export type TournamentDecade = 'ALL' | '1990s' | '2000s' | '2010s' | '2020s';
export type TournamentSort = 'newest' | 'oldest';

export interface TournamentFilterState {
  tournamentId: 'ALL' | TournamentId;
  decade: TournamentDecade;
  search: string;
  sort: TournamentSort;
}

export interface ChampionLeaderboardEntry {
  name: string;
  code: string;
  wins: number;
  runnerUps: number;
  finals: number;
  firstYear: number;
  lastYear: number;
  winYears: number[];
}

export interface TournamentSummary {
  totalEditions: number;
  uniqueWinners: number;
  topChampionName: string;
  topChampionWins: number;
  minYear: number | null;
  maxYear: number | null;
}

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function matchesDecade(year: number, decade: TournamentDecade): boolean {
  if (decade === 'ALL') return true;
  if (decade === '1990s') return year >= 1990 && year <= 1999;
  if (decade === '2000s') return year >= 2000 && year <= 2009;
  if (decade === '2010s') return year >= 2010 && year <= 2019;
  return year >= 2020;
}

export function filterTournamentEditions(
  editions: TournamentEdition[],
  filter: TournamentFilterState,
): TournamentEdition[] {
  const q = normalize(filter.search);
  const filtered = editions.filter((ed) => {
    if (filter.tournamentId !== 'ALL' && ed.tournamentId !== filter.tournamentId) {
      return false;
    }
    if (!matchesDecade(ed.year, filter.decade)) {
      return false;
    }
    if (q) {
      const hay = normalize(
        `${ed.year} ${ed.winnerName} ${ed.runnerUpName} ${ed.venue} ${ed.score} ${ed.note ?? ''}`,
      );
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const tournamentOrder: Record<TournamentId, number> = {
    'world-championship': 0,
    'world-matchplay': 1,
    'premier-league': 2,
  };

  return [...filtered].sort((a, b) => {
    if (a.year !== b.year) {
      return filter.sort === 'newest' ? b.year - a.year : a.year - b.year;
    }
    return tournamentOrder[a.tournamentId] - tournamentOrder[b.tournamentId];
  });
}

export function computeTournamentLeaderboard(
  editions: TournamentEdition[],
): ChampionLeaderboardEntry[] {
  const map = new Map<string, ChampionLeaderboardEntry>();

  const ensure = (name: string, code: string, year: number): ChampionLeaderboardEntry => {
    const existing = map.get(name);
    if (existing) {
      existing.firstYear = Math.min(existing.firstYear, year);
      existing.lastYear = Math.max(existing.lastYear, year);
      return existing;
    }
    const created: ChampionLeaderboardEntry = {
      name,
      code,
      wins: 0,
      runnerUps: 0,
      finals: 0,
      firstYear: year,
      lastYear: year,
      winYears: [],
    };
    map.set(name, created);
    return created;
  };

  for (const ed of editions) {
    const winner = ensure(ed.winnerName, ed.winnerCode, ed.year);
    winner.wins += 1;
    winner.finals += 1;
    winner.winYears.push(ed.year);

    const runner = ensure(ed.runnerUpName, ed.runnerUpCode, ed.year);
    runner.runnerUps += 1;
    runner.finals += 1;
  }

  return Array.from(map.values())
    .filter((entry) => entry.wins > 0)
    .map((entry) => ({
      ...entry,
      winYears: [...entry.winYears].sort((a, b) => a - b),
    }))
    .sort((a, b) => {
      if (b.wins !== a.wins) return b.wins - a.wins;
      if (b.runnerUps !== a.runnerUps) return b.runnerUps - a.runnerUps;
      return a.name.localeCompare(b.name, 'it');
    });
}

export function computeTournamentSummary(editions: TournamentEdition[]): TournamentSummary {
  if (editions.length === 0) {
    return {
      totalEditions: 0,
      uniqueWinners: 0,
      topChampionName: '—',
      topChampionWins: 0,
      minYear: null,
      maxYear: null,
    };
  }

  const leaderboard = computeTournamentLeaderboard(editions);
  let minYear = editions[0].year;
  let maxYear = editions[0].year;
  for (const ed of editions) {
    if (ed.year < minYear) minYear = ed.year;
    if (ed.year > maxYear) maxYear = ed.year;
  }

  return {
    totalEditions: editions.length,
    uniqueWinners: leaderboard.length,
    topChampionName: leaderboard[0]?.name ?? '—',
    topChampionWins: leaderboard[0]?.wins ?? 0,
    minYear,
    maxYear,
  };
}
