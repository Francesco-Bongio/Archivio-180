import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_PLAYERS, NATIONS } from './data';
import type { FilterState, Player, ViewMode } from './types/darts';
import {
  DEFAULT_FILTERS,
  computeArchiveSummary,
  filterAndSortPlayers,
  getNationStats,
  getUniqueBrands,
  getUniqueMainSponsors,
  groupPlayersByNationality,
  toggleFavoriteId,
} from './utils/players';
import { CompareView } from './components/CompareView';
import { EditorialInterlude } from './components/EditorialInterlude';
import { FavoritesView } from './components/FavoritesView';
import { FilterToolbar } from './components/FilterToolbar';
import { FlagBadge } from './components/FlagBadge';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NationsAtlasView } from './components/NationsAtlasView';
import { PlayerCard } from './components/PlayerCard';
import { PlayerDossierModal } from './components/PlayerDossierModal';
import { TournamentsView } from './components/TournamentsView';

const FAVORITES_KEY = 'archivio180_favorites_v1';
const INITIAL_VISIBLE = 24;
const PAGE_STEP = 24;

function loadFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewMode>('players');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [compareLeftId, setCompareLeftId] = useState<string>('luke-littler');
  const [compareRightId, setCompareRightId] = useState<string>('phil-taylor');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [filters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [favorites]);

  const summary = useMemo(() => computeArchiveSummary(ALL_PLAYERS), []);
  const brands = useMemo(() => getUniqueBrands(ALL_PLAYERS), []);
  const mainSponsors = useMemo(() => getUniqueMainSponsors(ALL_PLAYERS), []);
  const nationStats = useMemo(() => getNationStats(ALL_PLAYERS, NATIONS), []);

  const filteredPlayers = useMemo(
    () => filterAndSortPlayers(ALL_PLAYERS, filters),
    [filters],
  );

  const visiblePlayers = useMemo(
    () => filteredPlayers.slice(0, visibleCount),
    [filteredPlayers, visibleCount],
  );

  const nationGroups = useMemo(
    () => groupPlayersByNationality(visiblePlayers, NATIONS),
    [visiblePlayers],
  );

  const nationFullTotals = useMemo(() => {
    const totals = new Map<string, number>();
    for (const p of filteredPlayers) {
      totals.set(p.nationalityCode, (totals.get(p.nationalityCode) ?? 0) + 1);
    }
    return totals;
  }, [filteredPlayers]);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const favoritePlayers = useMemo(
    () => ALL_PLAYERS.filter((p) => favoriteSet.has(p.id)),
    [favoriteSet],
  );

  const selectedPlayer = useMemo(
    () => ALL_PLAYERS.find((p) => p.id === selectedPlayerId) ?? null,
    [selectedPlayerId],
  );

  const handleToggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => toggleFavoriteId(prev, id));
  }, []);

  const handleNavigate = (view: ViewMode) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreClick = () => {
    setActiveView('players');
    requestAnimationFrame(() => {
      const target = document.getElementById('archivio-filtri');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      searchInputRef.current?.focus({ preventScroll: true });
    });
  };

  const handleSelectNationFromAtlas = (code: string) => {
    setFilters({ ...DEFAULT_FILTERS, nationality: code, groupByNation: true });
    setActiveView('players');
    requestAnimationFrame(() => {
      const target = document.getElementById('archivio-filtri');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  const handleOpenRandom = () => {
    const candidates =
      ALL_PLAYERS.length > 1
        ? ALL_PLAYERS.filter((p) => p.id !== selectedPlayerId)
        : ALL_PLAYERS;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (pick) setSelectedPlayerId(pick.id);
  };

  const handleCompareWith = (playerId: string) => {
    setCompareLeftId(playerId);
    if (compareRightId === playerId) {
      const alt = ALL_PLAYERS.find((p) => p.id !== playerId);
      if (alt) setCompareRightId(alt.id);
    }
    setSelectedPlayerId(null);
    setActiveView('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPlayer = useCallback((player: Player) => {
    setSelectedPlayerId(player.id);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#171614]">
      <Header
        activeView={activeView}
        favoritesCount={favorites.length}
        onNavigate={handleNavigate}
        onOpenRandom={handleOpenRandom}
      />

      <main className="flex-1">
        {activeView === 'players' && (
          <>
            <HeroSection
              summary={summary}
              onExplore={handleExploreClick}
              onOpenNations={() => handleNavigate('nations')}
            />

            <FilterToolbar
              filters={filters}
              nations={NATIONS}
              brands={brands}
              mainSponsors={mainSponsors}
              totalCount={ALL_PLAYERS.length}
              filteredCount={filteredPlayers.length}
              onChange={setFilters}
              onReset={() => setFilters(DEFAULT_FILTERS)}
              searchInputRef={searchInputRef}
            />

            <section
              aria-label="Elenco giocatori di freccette"
              className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12"
            >
              {filteredPlayers.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#DDD8CE] p-10 text-center max-w-xl mx-auto">
                  <h2 className="font-display text-2xl font-medium text-[#171614]">
                    Nessun giocatore trovato
                  </h2>
                  <p className="mt-2 text-sm text-[#57534C]">
                    Nessuna scheda corrisponde ai filtri attuali. Prova ad ampliare la ricerca o azzera i criteri selezionati.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="mt-6 px-5 py-2.5 text-sm font-medium bg-[#154734] text-[#F8F6F1] rounded-md hover:bg-[#0E3325] transition-colors cursor-pointer"
                  >
                    Azzera tutti i filtri
                  </button>
                </div>
              ) : filters.groupByNation ? (
                <div className="space-y-14">
                  {nationGroups.map((group) => (
                    <div key={group.nation.code} id={`nation-${group.nation.code}`}>
                      <div className="pb-4 mb-6 border-b border-[#C8C1B2] flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <FlagBadge code={group.nation.code} size="lg" />
                          <div>
                            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#171614] leading-tight">
                              {group.nation.name}
                            </h2>
                            <p className="text-xs text-[#57534C] mt-0.5">
                              {group.nation.summary}
                            </p>
                          </div>
                        </div>
                        <p className="text-xs font-mono tabular-nums text-[#57534C] shrink-0">
                          {(() => {
                            const fullCount = nationFullTotals.get(group.nation.code) ?? group.players.length;
                            const countLabel =
                              group.players.length < fullCount
                                ? `${group.players.length} di ${fullCount} giocatori`
                                : `${group.players.length} ${group.players.length === 1 ? 'giocatore' : 'giocatori'}`;
                            return `${countLabel}${group.worldTitles > 0 ? ` · ${group.worldTitles} titoli mondiali` : ''}`;
                          })()}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {group.players.map((player) => (
                          <PlayerCard
                            key={player.id}
                            player={player}
                            isFavorite={favoriteSet.has(player.id)}
                            onSelect={handleOpenPlayer}
                            onToggleFavorite={handleToggleFavorite}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visiblePlayers.map((player) => (
                    <PlayerCard
                      key={player.id}
                      player={player}
                      isFavorite={favoriteSet.has(player.id)}
                      onSelect={handleOpenPlayer}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              )}

              {filteredPlayers.length > visiblePlayers.length && (() => {
                const remaining = filteredPlayers.length - visiblePlayers.length;
                const nextBatch = Math.min(PAGE_STEP, remaining);
                return (
                  <div className="mt-12 pt-8 border-t border-[#DDD8CE] flex flex-col items-center gap-4">
                    <p className="text-xs font-mono tabular-nums text-[#57534C]">
                      Visualizzati {visiblePlayers.length} di {filteredPlayers.length} giocatori
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
                        className="px-6 py-2.5 text-sm font-medium bg-[#154734] text-[#F8F6F1] rounded-md hover:bg-[#0E3325] transition-colors cursor-pointer"
                      >
                        Mostra altri {nextBatch} giocatori ({remaining} rimanenti)
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleCount(filteredPlayers.length)}
                        className="px-5 py-2.5 text-sm font-medium border border-[#C8C1B2] bg-[#FFFFFF] text-[#171614] rounded-md hover:border-[#154734] hover:text-[#154734] transition-colors cursor-pointer"
                      >
                        Mostra tutti ({filteredPlayers.length})
                      </button>
                    </div>
                  </div>
                );
              })()}
            </section>

            <EditorialInterlude />
          </>
        )}

        {activeView === 'nations' && (
          <NationsAtlasView
            stats={nationStats}
            onSelectNation={handleSelectNationFromAtlas}
          />
        )}

        {activeView === 'tournaments' && (
          <TournamentsView
            players={ALL_PLAYERS}
            onOpenPlayer={handleOpenPlayer}
          />
        )}

        {activeView === 'compare' && (
          <CompareView
            players={ALL_PLAYERS}
            leftId={compareLeftId}
            rightId={compareRightId}
            onChangeLeft={setCompareLeftId}
            onChangeRight={setCompareRightId}
            onOpenPlayer={handleOpenPlayer}
          />
        )}

        {activeView === 'favorites' && (
          <FavoritesView
            players={favoritePlayers}
            onSelect={handleOpenPlayer}
            onToggleFavorite={handleToggleFavorite}
            onExploreAll={() => handleNavigate('players')}
          />
        )}
      </main>

      <footer className="border-t border-[#DDD8CE] bg-[#EFECE5]/65">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534C]">
          <div>
            <p className="font-display text-base font-medium text-[#171614]">Archivio 180</p>
            <p className="mt-0.5">
              Almanacco indipendente per appassionati di freccette steel-tip · {summary.totalPlayers} giocatori in {summary.totalNations} nazioni.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('players')}
              className="hover:text-[#171614] hover:underline cursor-pointer"
            >
              Giocatori
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('nations')}
              className="hover:text-[#171614] hover:underline cursor-pointer"
            >
              Nazioni
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('tournaments')}
              className="hover:text-[#171614] hover:underline cursor-pointer"
            >
              Tornei
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('compare')}
              className="hover:text-[#171614] hover:underline cursor-pointer"
            >
              Confronto
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('favorites')}
              className="hover:text-[#171614] hover:underline cursor-pointer"
            >
              Preferiti
            </button>
          </div>
        </div>
      </footer>

      {selectedPlayer && (
        <PlayerDossierModal
          player={selectedPlayer}
          allPlayers={ALL_PLAYERS}
          isFavorite={favorites.includes(selectedPlayer.id)}
          onClose={() => setSelectedPlayerId(null)}
          onToggleFavorite={handleToggleFavorite}
          onCompareWith={handleCompareWith}
        />
      )}
    </div>
  );
}
