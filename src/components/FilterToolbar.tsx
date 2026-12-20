import React, { useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import type { BarrelShape, FilterState, GripStyle, NationMeta } from '../types/darts';
import {
  BARREL_SHAPE_LABELS,
  GRIP_STYLE_LABELS,
  countActiveFilters,
} from '../utils/players';
import { FlagBadge } from './FlagBadge';

interface FilterToolbarProps {
  filters: FilterState;
  nations: NationMeta[];
  brands: string[];
  mainSponsors: string[];
  totalCount: number;
  filteredCount: number;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

const BARREL_SHAPES: BarrelShape[] = ['straight', 'torpedo', 'tapered', 'bomb', 'scalloped'];
const GRIP_STYLES: GripStyle[] = ['ringed', 'dual-cut', 'micro', 'pixel', 'knurled'];

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  filters,
  nations,
  brands,
  mainSponsors,
  totalCount,
  filteredCount,
  onChange,
  onReset,
  searchInputRef,
}) => {
  const [advancedOpen, setAdvancedOpen] = useState(true);
  const activeCount = countActiveFilters(filters);

  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <section
      id="archivio-filtri"
      aria-label="Filtri avanzati archivio giocatori"
      className="bg-[#EFECE5]/65 border-b border-[#DDD8CE]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-5">
        {/* Top row: Search + Sort + Group toggle */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <label htmlFor="player-search" className="sr-only">
              Cerca giocatori per nome, soprannome, nazionalità, sponsor, freccette o walkout song
            </label>
            <Search
              className="w-4 h-4 text-[#6E6A61] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="player-search"
              type="search"
              value={filters.search}
              onChange={(e) => update('search', e.target.value)}
              placeholder="Cerca per nome, soprannome, nazione, sponsor, walkout song, freccette o titolo..."
              className="w-full h-11 pl-10 pr-10 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-sm text-[#171614] placeholder:text-[#787267] focus:border-[#154734]"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => update('search', '')}
                aria-label="Cancella ricerca"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6E6A61] hover:text-[#171614] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs font-medium text-[#57534C] whitespace-nowrap shrink-0">
                Ordina:
              </label>
              <select
                id="sort-select"
                value={filters.sortBy}
                onChange={(e) => update('sortBy', e.target.value as FilterState['sortBy'])}
                className="h-11 px-3 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-sm text-[#171614] focus:border-[#154734] cursor-pointer"
              >
                <option value="worldTitles">Titoli mondiali</option>
                <option value="average">Media 3 freccette (Record TV)</option>
                <option value="ranking">Ranking attuale</option>
                <option value="nationality">Nazionalità (A–Z)</option>
                <option value="sponsor">Sponsor principale (A–Z)</option>
                <option value="weightAsc">Peso freccette (leggere → pesanti)</option>
                <option value="weightDesc">Peso freccette (pesanti → leggere)</option>
                <option value="name">Nome (A–Z)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setAdvancedOpen((prev) => !prev)}
              aria-expanded={advancedOpen}
              className="h-11 px-3.5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium border border-[#C8C1B2] rounded-md bg-[#FFFFFF] text-[#171614] hover:bg-[#EFECE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              Filtri avanzati
              {activeCount > 0 ? ` (${activeCount})` : ''}
            </button>
          </div>
        </div>

        {/* Quick Nationality Selector Strip */}
        <div
          className="flex sm:flex-wrap items-center gap-1.5 overflow-x-auto sm:overflow-visible subtle-scroll pb-1"
          role="group"
          aria-label="Filtro rapido per nazionalità"
        >
          <button
            type="button"
            onClick={() => update('nationality', 'ALL')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filters.nationality === 'ALL'
                ? 'bg-[#154734] text-[#F8F6F1]'
                : 'bg-[#FFFFFF] text-[#57534C] border border-[#DDD8CE] hover:border-[#171614]/35 hover:text-[#171614]'
            }`}
          >
            Tutte le nazioni
          </button>
          {nations.map((nation) => {
            const active = filters.nationality === nation.code;
            return (
              <button
                key={nation.code}
                type="button"
                onClick={() => update('nationality', active ? 'ALL' : nation.code)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#154734] text-[#F8F6F1]'
                    : 'bg-[#FFFFFF] text-[#57534C] border border-[#DDD8CE] hover:border-[#171614]/35 hover:text-[#171614]'
                }`}
              >
                <FlagBadge code={nation.code} size="sm" />
                {nation.name}
              </button>
            );
          })}
        </div>

        {/* Expandable Advanced Filter Grid */}
        {advancedOpen && (
          <div className="pt-4 border-t border-[#DDD8CE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3.5">
            <div>
              <label htmlFor="filter-nation" className="block text-xs font-medium text-[#57534C] mb-1.5">
                Nazionalità
              </label>
              <select
                id="filter-nation"
                value={filters.nationality}
                onChange={(e) => update('nationality', e.target.value)}
                className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-xs sm:text-sm text-[#171614] cursor-pointer"
              >
                <option value="ALL">Tutte ({nations.length})</option>
                {nations.map((n) => (
                  <option key={n.code} value={n.code}>
                    {n.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-main-sponsor" className="block text-xs font-medium text-[#57534C] mb-1.5">
                Sponsor principale
              </label>
              <select
                id="filter-main-sponsor"
                value={filters.mainSponsor}
                onChange={(e) => update('mainSponsor', e.target.value)}
                className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-xs sm:text-sm text-[#171614] cursor-pointer"
              >
                <option value="ALL">Tutti gli sponsor</option>
                {mainSponsors.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-brand" className="block text-xs font-medium text-[#57534C] mb-1.5">
                Casa produttrice
              </label>
              <select
                id="filter-brand"
                value={filters.brand}
                onChange={(e) => update('brand', e.target.value)}
                className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-xs sm:text-sm text-[#171614] cursor-pointer"
              >
                <option value="ALL">Tutte le marche</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-shape" className="block text-xs font-medium text-[#57534C] mb-1.5">
                Forma fusto
              </label>
              <select
                id="filter-shape"
                value={filters.barrelShape}
                onChange={(e) => update('barrelShape', e.target.value as FilterState['barrelShape'])}
                className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-xs sm:text-sm text-[#171614] cursor-pointer"
              >
                <option value="ALL">Tutte le forme</option>
                {BARREL_SHAPES.map((shape) => (
                  <option key={shape} value={shape}>
                    {BARREL_SHAPE_LABELS[shape]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-grip" className="block text-xs font-medium text-[#57534C] mb-1.5">
                Tipo grip
              </label>
              <select
                id="filter-grip"
                value={filters.gripStyle}
                onChange={(e) => update('gripStyle', e.target.value as FilterState['gripStyle'])}
                className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-xs sm:text-sm text-[#171614] cursor-pointer"
              >
                <option value="ALL">Tutti i grip</option>
                {GRIP_STYLES.map((grip) => (
                  <option key={grip} value={grip}>
                    {GRIP_STYLE_LABELS[grip]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-weight" className="block text-xs font-medium text-[#57534C] mb-1.5">
                Peso freccette
              </label>
              <select
                id="filter-weight"
                value={filters.weightRange}
                onChange={(e) =>
                  update('weightRange', e.target.value as FilterState['weightRange'])
                }
                className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-xs sm:text-sm text-[#171614] cursor-pointer"
              >
                <option value="ALL">Tutti i pesi</option>
                <option value="light">Leggere (≤ 21.5 g)</option>
                <option value="medium">Medie (22–23.5 g)</option>
                <option value="heavy">Pesanti (≥ 24 g)</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-status" className="block text-xs font-medium text-[#57534C] mb-1.5">
                Stato
              </label>
              <select
                id="filter-status"
                value={filters.status}
                onChange={(e) => update('status', e.target.value as FilterState['status'])}
                className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#C8C1B2] rounded-md text-xs sm:text-sm text-[#171614] cursor-pointer"
              >
                <option value="ALL">Tutti</option>
                <option value="active">Attivi</option>
                <option value="legend">Leggende</option>
              </select>
            </div>
          </div>
        )}

        {/* Bottom status line & view layout switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#57534C]">
          <p className="tabular-nums">
            Mostrati <strong className="font-semibold text-[#171614]">{filteredCount}</strong> su{' '}
            {totalCount} giocatori
            {filters.nationality !== 'ALL' && (
              <>
                {' '}
                · {nations.find((n) => n.code === filters.nationality)?.name}
              </>
            )}
            {filters.mainSponsor !== 'ALL' && <> · Sponsor: {filters.mainSponsor}</>}
            {filters.barrelShape !== 'ALL' && (
              <> · Fusto: {BARREL_SHAPE_LABELS[filters.barrelShape]}</>
            )}
          </p>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center bg-[#E6E2D9] p-0.5 rounded-md" role="group" aria-label="Modalità visualizzazione">
              <button
                type="button"
                onClick={() => update('groupByNation', true)}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filters.groupByNation
                    ? 'bg-[#FFFFFF] text-[#171614] shadow-sm'
                    : 'text-[#57534C] hover:text-[#171614]'
                }`}
              >
                Per nazione
              </button>
              <button
                type="button"
                onClick={() => update('groupByNation', false)}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !filters.groupByNation
                    ? 'bg-[#FFFFFF] text-[#171614] shadow-sm'
                    : 'text-[#57534C] hover:text-[#171614]'
                }`}
              >
                Elenco unico
              </button>
            </div>

            {activeCount > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Azzera filtri
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
