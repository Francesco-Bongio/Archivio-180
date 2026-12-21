import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Trophy } from 'lucide-react';
import type { Player } from '../types/darts';
import {
  TOURNAMENTS,
  TOURNAMENT_EDITIONS,
  getTournamentById,
  resolveArchivePlayer,
  type TournamentEdition,
  type TournamentId,
} from '../data/tournaments';
import {
  computeTournamentLeaderboard,
  computeTournamentSummary,
  filterTournamentEditions,
  type TournamentDecade,
  type TournamentSort,
} from '../utils/tournaments';
import { FlagBadge } from './FlagBadge';

interface TournamentsViewProps {
  players: Player[];
  onOpenPlayer: (player: Player) => void;
}

const DECADES: { id: TournamentDecade; label: string }[] = [
  { id: 'ALL', label: 'Tutti i decenni' },
  { id: '2020s', label: 'Anni 2020' },
  { id: '2010s', label: 'Anni 2010' },
  { id: '2000s', label: 'Anni 2000' },
  { id: '1990s', label: 'Anni ’90' },
];

export const TournamentsView: React.FC<TournamentsViewProps> = ({
  players,
  onOpenPlayer,
}) => {
  const [selectedTournament, setSelectedTournament] = useState<'ALL' | TournamentId>(
    'world-championship',
  );
  const [decade, setDecade] = useState<TournamentDecade>('ALL');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<TournamentSort>('newest');

  const playerLookup = useMemo(() => {
    const cache = new Map<string, Player | undefined>();
    return (name: string): Player | undefined => {
      if (cache.has(name)) return cache.get(name);
      const found = resolveArchivePlayer(name, players);
      cache.set(name, found);
      return found;
    };
  }, [players]);

  const tournamentCounts = useMemo(() => {
    const counts = new Map<TournamentId, number>();
    for (const ed of TOURNAMENT_EDITIONS) {
      counts.set(ed.tournamentId, (counts.get(ed.tournamentId) ?? 0) + 1);
    }
    return counts;
  }, []);

  const tournamentEditions = useMemo(() => {
    if (selectedTournament === 'ALL') return TOURNAMENT_EDITIONS;
    return TOURNAMENT_EDITIONS.filter((ed) => ed.tournamentId === selectedTournament);
  }, [selectedTournament]);

  const activeMeta =
    selectedTournament === 'ALL' ? undefined : getTournamentById(selectedTournament);

  const summary = useMemo(
    () => computeTournamentSummary(tournamentEditions),
    [tournamentEditions],
  );

  const leaderboard = useMemo(
    () => computeTournamentLeaderboard(tournamentEditions),
    [tournamentEditions],
  );

  const filteredEditions = useMemo(
    () =>
      filterTournamentEditions(TOURNAMENT_EDITIONS, {
        tournamentId: selectedTournament,
        decade,
        search,
        sort,
      }),
    [selectedTournament, decade, search, sort],
  );

  const maxWins = leaderboard[0]?.wins ?? 1;
  const hasFilters = decade !== 'ALL' || search.trim().length > 0;

  const renderPlayerLink = (
    name: string,
    emphasize = false,
  ): React.ReactNode => {
    const match = playerLookup(name);
    if (!match) {
      return (
        <span className={emphasize ? 'font-medium text-[#171614]' : 'text-[#57534C]'}>
          {name}
        </span>
      );
    }
    return (
      <button
        type="button"
        onClick={() => onOpenPlayer(match)}
        className={`inline-flex items-center gap-1 text-left transition-colors cursor-pointer group ${
          emphasize
            ? 'font-medium text-[#171614] hover:text-[#154734]'
            : 'text-[#57534C] hover:text-[#154734]'
        }`}
        title={`Apri scheda di ${match.fullName}`}
      >
        <span className="group-hover:underline">{name}</span>
        <ArrowUpRight
          className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#154734] transition-opacity shrink-0"
          aria-hidden="true"
        />
      </button>
    );
  };

  const formatScoreLabel = (ed: TournamentEdition) =>
    `${ed.score} ${ed.scoreUnit}`;

  return (
    <section
      aria-label="Cronologia dei principali tornei PDC"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-12"
    >
      {/* Header */}
      <header className="max-w-3xl">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#154734]">
          Albo d’Oro PDC
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#171614] leading-[1.08]">
          Cronologia dei principali tornei e vincitori storici.
        </h1>
        <p className="mt-4 text-base text-[#57534C] leading-relaxed">
          Tutte le finali del World Championship, del World Matchplay e della Premier League Darts: punteggi, sedi, plurivincitori e collegamenti diretti alle schede dei campioni presenti nell’archivio.
        </p>
      </header>

      {/* Tournament selector cards (flat editorial hairline cards, zero pills) */}
      <div
        role="tablist"
        aria-label="Seleziona torneo PDC"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {TOURNAMENTS.map((t) => {
          const isActive = selectedTournament === t.id;
          const count = tournamentCounts.get(t.id) ?? 0;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedTournament(t.id)}
              className={`text-left p-5 border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                isActive
                  ? 'bg-[#FFFFFF] border-[#154734] border-t-2 border-t-[#154734]'
                  : 'bg-[#FFFFFF] border-[#DDD8CE] hover:border-[#154734]/50'
              }`}
            >
              <div>
                <p className="text-[11px] font-mono tabular-nums text-[#6E6A61]">
                  {t.periodLabel} · {count} edizioni
                </p>
                <h2
                  className={`mt-1.5 font-display text-lg font-medium leading-snug ${
                    isActive ? 'text-[#154734]' : 'text-[#171614]'
                  }`}
                >
                  {t.shortName}
                </h2>
                <p className="mt-1 text-xs text-[#57534C] leading-relaxed">
                  {t.subtitle}
                </p>
              </div>
              <p className="text-[11px] text-[#6E6A61] pt-2 border-t border-[#EFECE5] truncate">
                {t.trophyLabel}
              </p>
            </button>
          );
        })}

        <button
          type="button"
          role="tab"
          aria-selected={selectedTournament === 'ALL'}
          onClick={() => setSelectedTournament('ALL')}
          className={`text-left p-5 border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
            selectedTournament === 'ALL'
              ? 'bg-[#FFFFFF] border-[#154734] border-t-2 border-t-[#154734]'
              : 'bg-[#FFFFFF] border-[#DDD8CE] hover:border-[#154734]/50'
          }`}
        >
          <div>
            <p className="text-[11px] font-mono tabular-nums text-[#6E6A61]">
              1994–2026 · {TOURNAMENT_EDITIONS.length} finali
            </p>
            <h2
              className={`mt-1.5 font-display text-lg font-medium leading-snug ${
                selectedTournament === 'ALL' ? 'text-[#154734]' : 'text-[#171614]'
              }`}
            >
              Tutti i tornei
            </h2>
            <p className="mt-1 text-xs text-[#57534C] leading-relaxed">
              Vista combinata delle tre competizioni principali
            </p>
          </div>
          <p className="text-[11px] text-[#6E6A61] pt-2 border-t border-[#EFECE5]">
            Triple Crown PDC
          </p>
        </button>
      </div>

      {/* Selected tournament overview + summary numerals */}
      <div className="bg-[#FFFFFF] border border-[#DDD8CE] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#EFECE5]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#154734]">
              {activeMeta ? activeMeta.name : 'Panoramica Combinata · Triple Crown PDC'}
            </p>
            <p className="mt-2 text-sm text-[#57534C] leading-relaxed">
              {activeMeta
                ? activeMeta.description
                : 'Confronto cronologico congiunto delle finali del World Championship (1994–2026), World Matchplay (1994–2026) e Premier League Darts (2005–2026).'}
            </p>
          </div>
          {activeMeta && (
            <div className="text-xs text-[#57534C] shrink-0 lg:text-right space-y-1">
              <p>
                <span className="text-[#6E6A61]">Sede principale:</span>{' '}
                <span className="text-[#171614] font-medium">{activeMeta.venue}</span>
              </p>
              <p>
                <span className="text-[#6E6A61]">Formula:</span>{' '}
                <span className="text-[#171614] font-medium">{activeMeta.formatLabel}</span>
              </p>
            </div>
          )}
        </div>

        {/* Unboxed KPI strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.08em] text-[#6E6A61]">Edizioni archiviate</p>
            <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#171614]">
              {summary.totalEditions}
            </p>
            <p className="text-xs text-[#57534C] mt-0.5 font-mono tabular-nums">
              {summary.minYear && summary.maxYear
                ? `${summary.minYear}–${summary.maxYear}`
                : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.08em] text-[#6E6A61]">Vincitori distinti</p>
            <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#171614]">
              {summary.uniqueWinners}
            </p>
            <p className="text-xs text-[#57534C] mt-0.5">campioni diversi</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.08em] text-[#6E6A61]">Recordman</p>
            <p className="mt-1 font-display text-xl sm:text-2xl font-medium text-[#171614] leading-tight">
              {summary.topChampionName}
            </p>
            <p className="text-xs text-[#154734] mt-0.5 font-mono tabular-nums font-medium">
              {summary.topChampionWins} {summary.topChampionWins === 1 ? 'titolo' : 'titoli'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.08em] text-[#6E6A61]">Ultimo campione</p>
            {(() => {
              const latest = tournamentEditions[0];
              if (!latest) return <p className="mt-1 text-lg text-[#171614]">—</p>;
              return (
                <>
                  <p className="mt-1 font-display text-xl sm:text-2xl font-medium text-[#171614] leading-tight">
                    {latest.winnerName}
                  </p>
                  <p className="text-xs text-[#57534C] mt-0.5 font-mono tabular-nums">
                    {latest.year} · {latest.score} {latest.scoreUnit}
                  </p>
                </>
              );
            })()}
          </div>
        </div>
      </div>

      {/* Champions Leaderboard */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#C8C1B2]">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-[#154734]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#171614]">
              Albo dei vincitori
            </h2>
          </div>
          <p className="text-xs font-mono tabular-nums text-[#57534C]">
            {leaderboard.length} {leaderboard.length === 1 ? 'campione' : 'campioni'}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#DDD8CE] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#DDD8CE] bg-[#F4F1EA] text-xs font-medium text-[#57534C]">
                <th className="px-5 py-3 w-12">#</th>
                <th className="px-5 py-3">Campione</th>
                <th className="px-5 py-3 w-52">Titoli</th>
                <th className="px-5 py-3 text-right">Finali perse</th>
                <th className="px-5 py-3">Anni dei successi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE5] text-sm">
              {leaderboard.map((entry, idx) => {
                const widthPct = Math.max(8, Math.round((entry.wins / maxWins) * 100));
                return (
                  <tr key={entry.name} className="hover:bg-[#F8F6F1]/70">
                    <td className="px-5 py-3 font-mono tabular-nums text-xs text-[#6E6A61]">
                      {idx + 1}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <FlagBadge code={entry.code} size="sm" />
                        {renderPlayerLink(entry.name, true)}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono tabular-nums font-semibold text-[#154734] w-6 shrink-0">
                          {entry.wins}
                        </span>
                        <div className="flex-1 h-2 bg-[#EFECE5]">
                          <div
                            className="h-full bg-[#154734]"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#57534C]">
                      {entry.runnerUps}
                    </td>
                    <td className="px-5 py-3 font-mono tabular-nums text-xs text-[#57534C]">
                      {entry.winYears.join(', ')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Timeline Filters & Chronology */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#C8C1B2]">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#171614]">
            Cronologia delle finali
          </h2>
          <p className="text-xs font-mono tabular-nums text-[#57534C]">
            Mostrate {filteredEditions.length} di {tournamentEditions.length} edizioni
          </p>
        </div>

        {/* Filter bar */}
        <div className="bg-[#FFFFFF] border border-[#DDD8CE] p-4 flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-[#6E6A61] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="tournament-search" className="sr-only">
              Cerca vincitore, finalista, anno, sede o nota storica
            </label>
            <input
              id="tournament-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cerca vincitore, finalista, anno o sede…"
              className="w-full h-10 pl-9 pr-3 text-sm bg-[#F8F6F1] border border-[#C8C1B2] rounded-md text-[#171614] placeholder:text-[#787267]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="tournament-decade" className="sr-only">
              Filtra per decennio
            </label>
            <select
              id="tournament-decade"
              value={decade}
              onChange={(e) => setDecade(e.target.value as TournamentDecade)}
              className="h-10 px-3 text-sm bg-[#F8F6F1] border border-[#C8C1B2] rounded-md text-[#171614] cursor-pointer"
            >
              {DECADES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>

            <label htmlFor="tournament-sort" className="sr-only">
              Ordine cronologico
            </label>
            <select
              id="tournament-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as TournamentSort)}
              className="h-10 px-3 text-sm bg-[#F8F6F1] border border-[#C8C1B2] rounded-md text-[#171614] cursor-pointer"
            >
              <option value="newest">Più recenti</option>
              <option value="oldest">Cronologico (dal 1994)</option>
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setDecade('ALL');
                  setSearch('');
                }}
                className="h-10 px-3 text-xs font-medium text-[#9B1C1C] hover:underline cursor-pointer"
              >
                Azzera
              </button>
            )}
          </div>
        </div>

        {/* Chronological Timeline List */}
        {filteredEditions.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#DDD8CE] p-10 text-center">
            <p className="font-display text-xl text-[#171614]">
              Nessuna edizione trovata
            </p>
            <p className="mt-1 text-sm text-[#57534C]">
              Prova a cambiare decennio o parola chiave di ricerca.
            </p>
          </div>
        ) : (
          <ol className="relative border-l-2 border-[#DDD8CE] ml-3 sm:ml-4 space-y-4 pl-5 sm:pl-7">
            {filteredEditions.map((ed) => {
              const tMeta = getTournamentById(ed.tournamentId);
              return (
                <li
                  key={`${ed.tournamentId}-${ed.year}`}
                  className="relative bg-[#FFFFFF] border border-[#DDD8CE] p-4 sm:p-5"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] sm:-left-[35px] top-6 w-2.5 h-2.5 rounded-full bg-[#154734] ring-4 ring-[#F8F6F1]"
                  />

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-mono tabular-nums text-lg sm:text-xl font-semibold text-[#171614]">
                        {ed.year}
                      </span>
                      {selectedTournament === 'ALL' && tMeta && (
                        <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#154734]">
                          {tMeta.shortName}
                        </span>
                      )}
                      <span className="text-xs text-[#6E6A61]">{ed.venue}</span>
                    </div>

                    <span className="font-mono tabular-nums text-xs font-semibold text-[#154734] bg-[#F4F1EA] border border-[#E5E0D5] px-2.5 py-1 self-start md:self-auto shrink-0">
                      {formatScoreLabel(ed)}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm sm:text-base">
                    <div className="inline-flex items-center gap-2">
                      <FlagBadge code={ed.winnerCode} size="sm" />
                      {renderPlayerLink(ed.winnerName, true)}
                    </div>
                    <span className="text-xs uppercase tracking-[0.08em] text-[#6E6A61]">
                      batte
                    </span>
                    <div className="inline-flex items-center gap-2">
                      <FlagBadge code={ed.runnerUpCode} size="sm" />
                      {renderPlayerLink(ed.runnerUpName, false)}
                    </div>
                  </div>

                  {ed.note && (
                    <p className="mt-3 pt-2.5 border-t border-[#EFECE5] text-xs sm:text-sm text-[#57534C] leading-relaxed">
                      {ed.note}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
};
