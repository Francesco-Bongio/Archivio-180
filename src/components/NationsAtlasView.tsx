import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { NationStat } from '../utils/players';
import { formatWeight } from '../utils/players';
import { FlagBadge } from './FlagBadge';

interface NationsAtlasViewProps {
  stats: NationStat[];
  onSelectNation: (code: string) => void;
}

export const NationsAtlasView: React.FC<NationsAtlasViewProps> = ({
  stats,
  onSelectNation,
}) => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
      <div className="pb-8 border-b border-[#DDD8CE] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534C]">
            Atlante Geografico · {stats.length} Nazioni
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#171614] tracking-[-0.02em]">
            Le nazioni delle freccette
          </h1>
        </div>
        <p className="text-sm text-[#57534C] max-w-[48ch]">
          Dalla tradizione britannica e olandese fino all’ascesa tedesca, europea e asiatica: seleziona una nazione per aprire tutte le schede dei suoi giocatori.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((nation) => (
          <article
            key={nation.code}
            className="bg-[#FFFFFF] border border-[#DDD8CE] p-6 flex flex-col hover:border-[#154734]/60 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <FlagBadge code={nation.code} size="lg" />
                <div className="min-w-0">
                  <h2 className="font-display text-xl font-medium text-[#171614] truncate">
                    {nation.name}
                  </h2>
                  <p className="text-xs text-[#6E6A61] font-mono tabular-nums">
                    {nation.playerCount}{' '}
                    {nation.playerCount === 1 ? 'giocatore' : 'giocatori'} ·{' '}
                    {nation.activeCount} attivi
                    {nation.legendCount > 0 ? `, ${nation.legendCount} legg.` : ''}
                  </p>
                </div>
              </div>
              {nation.totalWorldTitles > 0 && (
                <span className="font-mono tabular-nums text-xs font-semibold text-[#154734] shrink-0">
                  {nation.totalWorldTitles} WC
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#57534C] flex-1">
              {nation.summary}
            </p>

            {/* Quantitative summary row */}
            <div className="mt-5 pt-4 border-t border-[#EFECE5] grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="block text-[#6E6A61]">Major</span>
                <span className="font-mono tabular-nums font-medium text-[#171614] text-sm">
                  {nation.totalMajorTitles}
                </span>
              </div>
              <div>
                <span className="block text-[#6E6A61]">9-Darter TV</span>
                <span className="font-mono tabular-nums font-medium text-[#171614] text-sm">
                  {nation.totalNineDarters}
                </span>
              </div>
              <div>
                <span className="block text-[#6E6A61]">Peso medio</span>
                <span className="font-mono tabular-nums font-medium text-[#171614] text-sm">
                  {formatWeight(nation.averageDartWeight)}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#EFECE5] flex items-center justify-between gap-2">
              <p className="text-xs text-[#57534C] truncate">
                {nation.topPlayers.map((p) => p.fullName).join(', ')}
              </p>
              <button
                type="button"
                onClick={() => onSelectNation(nation.code)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#154734] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Vedi schede
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
