import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_PLAYERS, NATIONS } from '../data';
import {
  DEFAULT_FILTERS,
  calculateAge,
  comparePlayersSpec,
  computeArchiveSummary,
  countActiveFilters,
  filterAndSortPlayers,
  formatItalianDate,
  formatWeight,
  getNationStats,
  getPlayerCareerBenchmark,
  getUniqueBrands,
  getUniqueMainSponsors,
  groupPlayersByNationality,
  matchesWeightRange,
  toggleFavoriteId,
} from './players';

test('filterAndSortPlayers filters by nationality NED and returns Dutch players only', () => {
  const res = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    nationality: 'NED',
  });
  assert.ok(res.length >= 5);
  assert.ok(res.every((p) => p.nationalityCode === 'NED'));
  assert.ok(res.some((p) => p.id === 'michael-van-gerwen'));
  assert.ok(res.some((p) => p.id === 'raymond-van-barneveld'));
});

test('filterAndSortPlayers filters by mainSponsor, barrelShape, and gripStyle', () => {
  const bySponsor = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    mainSponsor: 'Keukenconcurrent',
  });
  assert.ok(bySponsor.some((p) => p.id === 'michael-van-gerwen'));

  const byShape = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    barrelShape: 'scalloped',
  });
  assert.ok(byShape.some((p) => p.id === 'simon-whitlock'));
  assert.ok(byShape.some((p) => p.id === 'joe-cullen'));

  const byBomb = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    barrelShape: 'bomb',
  });
  assert.ok(byBomb.some((p) => p.id === 'john-lowe'));
  assert.ok(byBomb.some((p) => p.id === 'ryan-searle'));

  const byPixel = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    gripStyle: 'pixel',
  });
  assert.ok(byPixel.some((p) => p.id === 'phil-taylor'));
  assert.ok(byPixel.some((p) => p.id === 'luke-littler'));
});

test('filterAndSortPlayers searches by walkout song, major title, barrel label, and past dart model', () => {
  const bySong = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    search: 'Mr. Brightside',
  });
  assert.ok(bySong.some((p) => p.id === 'nathan-aspinall'));

  const byPastDart = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    search: 'Phase 5',
  });
  assert.ok(byPastDart.some((p) => p.id === 'phil-taylor'));
  assert.ok(byPastDart.some((p) => p.id === 'john-lowe'));

  const byTitle = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    search: 'World Matchplay',
  });
  assert.ok(byTitle.some((p) => p.id === 'phil-taylor'));
  assert.ok(byTitle.some((p) => p.id === 'nathan-aspinall'));

  const byAccentInsensitive = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    search: 'suljovic',
  });
  assert.ok(byAccentInsensitive.some((p) => p.id === 'mensur-suljovic'));
  assert.ok(byAccentInsensitive.some((p) => p.id === 'rowby-john-rodriguez'));
});

test('filterAndSortPlayers sorts by weight, average, nationality, and sponsor', () => {
  const lightFirst = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    sortBy: 'weightAsc',
  });
  assert.equal(lightFirst[0].id, 'dennis-priestley'); // 15g

  const heavyFirst = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    sortBy: 'weightDesc',
  });
  assert.equal(heavyFirst[0].id, 'ryan-searle'); // 32g

  const byAvg = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    sortBy: 'average',
  });
  assert.equal(byAvg[0].id, 'peter-wright'); // 123.50

  const byNat = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    sortBy: 'nationality',
  });
  assert.equal(byNat[0].nationalityName, 'Argentina');

  const bySponsor = filterAndSortPlayers(ALL_PLAYERS, {
    ...DEFAULT_FILTERS,
    sortBy: 'sponsor',
  });
  assert.ok(bySponsor.length === ALL_PLAYERS.length);
});

test('countActiveFilters counts all non-default filter criteria', () => {
  assert.equal(countActiveFilters(DEFAULT_FILTERS), 0);
  assert.equal(
    countActiveFilters({
      ...DEFAULT_FILTERS,
      nationality: 'ENG',
      mainSponsor: 'Target Darts',
      barrelShape: 'torpedo',
      search: 'taylor',
    }),
    4,
  );
});

test('matchesWeightRange classifies light, medium, and heavy weights', () => {
  assert.equal(matchesWeightRange(18, 'light'), true);
  assert.equal(matchesWeightRange(21.5, 'light'), true);
  assert.equal(matchesWeightRange(22, 'medium'), true);
  assert.equal(matchesWeightRange(23, 'medium'), true);
  assert.equal(matchesWeightRange(24, 'heavy'), true);
  assert.equal(matchesWeightRange(32, 'heavy'), true);
  assert.equal(matchesWeightRange(23, 'heavy'), false);
});

test('groupPlayersByNationality groups all players with England largest', () => {
  const groups = groupPlayersByNationality(ALL_PLAYERS, NATIONS);
  assert.equal(groups[0].nation.code, 'ENG');
  const summed = groups.reduce((acc, g) => acc + g.players.length, 0);
  assert.equal(summed, ALL_PLAYERS.length);
});

test('getNationStats computes accurate world title totals', () => {
  const stats = getNationStats(ALL_PLAYERS, NATIONS);
  const eng = stats.find((s) => s.code === 'ENG');
  const ned = stats.find((s) => s.code === 'NED');
  assert.ok(eng && eng.totalWorldTitles >= 35);
  assert.ok(ned && ned.totalWorldTitles >= 10);
});

test('expanded archive contains 171 unique players across 36 valid nations including 2026/2027 WC fields', () => {
  assert.equal(ALL_PLAYERS.length, 171);
  const ids = new Set(ALL_PLAYERS.map((p) => p.id));
  assert.equal(ids.size, ALL_PLAYERS.length);
  const nationCodes = new Set(NATIONS.map((n) => n.code));
  assert.equal(nationCodes.size, 36);
  assert.ok(ALL_PLAYERS.every((p) => nationCodes.has(p.nationalityCode)));
  for (const requiredId of [
    'jose-de-sousa',
    'beau-greaves',
    'thibault-tricole',
    'haupai-puha',
    'alexis-toylo',
    'haruki-muramatsu',
    'motomu-sakai',
    'paolo-nebrida',
    'paul-lim',
    'david-munyua',
    'nitin-kumar',
    'kaya-baysal',
    'kam-weng-cheng',
    'jesus-salate',
    'lisa-ashton',
    'ricky-evans',
    'luke-woodhouse',
    'niels-zonneveld',
    'niko-springer',
    'cristo-reyes',
    'darius-labanauskas',
    'cor-dekker',
    'andras-borbely',
    'andreas-harrysson',
    'alan-soutar',
  ]) {
    assert.ok(ALL_PLAYERS.some((p) => p.id === requiredId), `Missing player: ${requiredId}`);
  }
});

test('computeArchiveSummary, getUniqueBrands, getUniqueMainSponsors and benchmark return valid data', () => {
  const summary = computeArchiveSummary(ALL_PLAYERS);
  assert.equal(summary.totalPlayers, ALL_PLAYERS.length);
  assert.equal(summary.totalNations, 36);
  assert.ok(summary.totalDartSetups > summary.totalPlayers);
  assert.ok(summary.averageWeight > 20 && summary.averageWeight < 26);
  assert.ok(summary.averageThreeDartPeak > 100 && summary.averageThreeDartPeak < 120);

  const brands = getUniqueBrands(ALL_PLAYERS);
  assert.ok(brands.includes('Target Darts'));
  assert.ok(brands.includes('Red Dragon'));
  assert.ok(brands.includes('Winmau'));
  assert.ok(brands.includes("Bull's"));
  assert.ok(brands.includes('TRiNiDAD'));
  assert.ok(brands.includes('One80'));
  assert.ok(brands.includes('Beazd Darts'));
  assert.equal(brands.includes("Bull's DE"), false);
  assert.equal(brands.includes("Bull's NL"), false);
  assert.equal(brands.includes('Target Japan'), false);

  const sponsors = getUniqueMainSponsors(ALL_PLAYERS);
  assert.ok(sponsors.includes('Target Darts'));
  assert.ok(sponsors.includes('BoohooMAN'));
  assert.ok(sponsors.includes('Selco'));
  assert.ok(sponsors.includes('Winmau'));
  assert.equal(sponsors.includes('Winmau Darts'), false);
  assert.equal(sponsors.includes('Unicorn Darts'), false);

  const wright = ALL_PLAYERS.find((p) => p.id === 'peter-wright')!;
  const bench = getPlayerCareerBenchmark(wright, ALL_PLAYERS);
  assert.equal(bench.averageRankPosition, 1);
  assert.ok(bench.averageDeltaVsArchive > 0);
});

test('formatWeight, formatItalianDate, calculateAge, toggleFavoriteId work accurately', () => {
  assert.equal(formatWeight(23), '23 g');
  assert.equal(formatWeight(21.5), '21.5 g');
  assert.equal(formatItalianDate('1960-08-13'), '13 agosto 1960');
  assert.equal(calculateAge('2007-01-21'), 19);
  assert.deepEqual(toggleFavoriteId(['a'], 'b'), ['a', 'b']);
  assert.deepEqual(toggleFavoriteId(['a', 'b'], 'a'), ['b']);
});

test('comparePlayersSpec calculates deltas between Phil Taylor and Luke Littler', () => {
  const taylor = ALL_PLAYERS.find((p) => p.id === 'phil-taylor')!;
  const littler = ALL_PLAYERS.find((p) => p.id === 'luke-littler')!;
  const delta = comparePlayersSpec(taylor, littler);
  assert.equal(delta.weightDelta, 3); // 26 - 23
  assert.equal(delta.worldTitlesDelta, 15); // 16 - 1
  assert.ok(delta.lengthDelta < 0); // 41 - 52
});
