import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_PLAYERS } from '../data';
import {
  TOURNAMENTS,
  TOURNAMENT_EDITIONS,
  resolveArchivePlayer,
} from '../data/tournaments';
import {
  computeTournamentLeaderboard,
  computeTournamentSummary,
  filterTournamentEditions,
} from './tournaments';

test('PDC tournament dataset contains 3 tournaments and 88 unique editions up to 2026', () => {
  assert.equal(TOURNAMENTS.length, 3);
  assert.equal(TOURNAMENT_EDITIONS.length, 88);

  const wc = TOURNAMENT_EDITIONS.filter((e) => e.tournamentId === 'world-championship');
  const wm = TOURNAMENT_EDITIONS.filter((e) => e.tournamentId === 'world-matchplay');
  const pl = TOURNAMENT_EDITIONS.filter((e) => e.tournamentId === 'premier-league');
  assert.equal(wc.length, 33); // 1994–2026
  assert.equal(wm.length, 33); // 1994–2026
  assert.equal(pl.length, 22); // 2005–2026

  const keys = new Set(TOURNAMENT_EDITIONS.map((e) => `${e.tournamentId}-${e.year}`));
  assert.equal(keys.size, TOURNAMENT_EDITIONS.length);
});

test('tournament summaries and record holders match historical PDC records', () => {
  const wcSum = computeTournamentSummary(
    TOURNAMENT_EDITIONS.filter((e) => e.tournamentId === 'world-championship'),
  );
  assert.equal(wcSum.topChampionName, 'Phil Taylor');
  assert.equal(wcSum.topChampionWins, 14);
  assert.equal(wcSum.minYear, 1994);
  assert.equal(wcSum.maxYear, 2026);

  const wmSum = computeTournamentSummary(
    TOURNAMENT_EDITIONS.filter((e) => e.tournamentId === 'world-matchplay'),
  );
  assert.equal(wmSum.topChampionName, 'Phil Taylor');
  assert.equal(wmSum.topChampionWins, 16);

  const plSum = computeTournamentSummary(
    TOURNAMENT_EDITIONS.filter((e) => e.tournamentId === 'premier-league'),
  );
  assert.equal(plSum.topChampionName, 'Michael van Gerwen');
  assert.equal(plSum.topChampionWins, 7);

  const wc2004 = TOURNAMENT_EDITIONS.find(
    (e) => e.tournamentId === 'world-championship' && e.year === 2004,
  );
  assert.equal(wc2004?.score, '7–6');

  const pl2023 = TOURNAMENT_EDITIONS.find(
    (e) => e.tournamentId === 'premier-league' && e.year === 2023,
  );
  assert.equal(pl2023?.winnerName, 'Michael van Gerwen');
  assert.equal(pl2023?.runnerUpName, 'Gerwyn Price');
  assert.equal(pl2023?.score, '11–5');
});

test('filterTournamentEditions filters by tournament, decade, search query, and sort order', () => {
  const wc2020s = filterTournamentEditions(TOURNAMENT_EDITIONS, {
    tournamentId: 'world-championship',
    decade: '2020s',
    search: '',
    sort: 'newest',
  });
  assert.equal(wc2020s.length, 7); // 2020–2026
  assert.equal(wc2020s[0].year, 2026);
  assert.equal(wc2020s[wc2020s.length - 1].year, 2020);

  const byAccent = filterTournamentEditions(TOURNAMENT_EDITIONS, {
    tournamentId: 'ALL',
    decade: 'ALL',
    search: 'suljovic',
    sort: 'newest',
  });
  assert.equal(byAccent.length, 1);
  assert.equal(byAccent[0].tournamentId, 'world-matchplay');
  assert.equal(byAccent[0].year, 2018);

  const oldestFirst = filterTournamentEditions(TOURNAMENT_EDITIONS, {
    tournamentId: 'premier-league',
    decade: 'ALL',
    search: '',
    sort: 'oldest',
  });
  assert.equal(oldestFirst[0].year, 2005);
  assert.equal(oldestFirst[oldestFirst.length - 1].year, 2026);
});

test('computeTournamentLeaderboard and resolveArchivePlayer link to real player dossiers', () => {
  const plBoard = computeTournamentLeaderboard(
    TOURNAMENT_EDITIONS.filter((e) => e.tournamentId === 'premier-league'),
  );
  assert.equal(plBoard[0].name, 'Michael van Gerwen');
  assert.equal(plBoard[0].wins, 7);
  assert.equal(plBoard[1].name, 'Phil Taylor');
  assert.equal(plBoard[1].wins, 6);

  assert.equal(resolveArchivePlayer('Luke Littler', ALL_PLAYERS)?.id, 'luke-littler');
  assert.equal(resolveArchivePlayer('Dimitri Van den Bergh', ALL_PLAYERS)?.id, 'dimitri-van-den-bergh');
  assert.equal(resolveArchivePlayer('José de Sousa', ALL_PLAYERS)?.id, 'jose-de-sousa');
  assert.equal(resolveArchivePlayer('Larry Butler', ALL_PLAYERS), undefined);
});
