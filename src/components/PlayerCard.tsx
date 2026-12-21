import React from 'react';
import { ArrowUpRight, Heart } from 'lucide-react';
import type { Player } from '../types/darts';
import {
  BARREL_SHAPE_LABELS,
  formatWeight,
  getPrimaryDart,
} from '../utils/players';
import { DartDiagram } from './DartDiagram';
import { FlagBadge } from './FlagBadge';
import { JerseyIllustration } from './JerseyIllustration';

interface PlayerCardProps {
  player: Player;
  isFavorite: boolean;
  onSelect: (player: Player) => void;
  onToggleFavorite: (id: string) => void;
}

const PlayerCardInner: React.FC<PlayerCardProps> = ({
  player,
  isFavorite,
  onSelect,
  onToggleFavorite,
}) => {
  const dart = getPrimaryDart(player);
  const jersey = player.jerseys[0];

  return (
    <article className="cv-card group bg-[#FFFFFF] border border-[#DDD8CE] hover:border-[#154734]/60 transition-colors flex flex-col">
      {/* Top unboxed metadata row + favorite affordance */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-2 border-b border-[#EFECE5]">
        <div className="flex items-center gap-2 text-xs text-[#57534C] min-w-0">
          <FlagBadge code={player.nationalityCode} size="sm" />
          <span className="truncate">{player.nationalityName}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0">{player.status === 'legend' ? 'Leggenda' : 'Attivo'}</span>
          {player.currentRanking != null && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums shrink-0 text-[#171614]">
                #{player.currentRanking}
              </span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => onToggleFavorite(player.id)}
          aria-label={
            isFavorite
              ? `Rimuovi ${player.fullName} dai preferiti`
              : `Aggiungi ${player.fullName} ai preferiti`
          }
          aria-pressed={isFavorite}
          className={`p-1.5 rounded hover:bg-[#EFECE5] transition-colors shrink-0 cursor-pointer ${
            isFavorite ? 'text-[#9B1C1C]' : 'text-[#787267] hover:text-[#171614]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Main clickable player identity button */}
      <button
        type="button"
        onClick={() => onSelect(player)}
        className="text-left flex-1 flex flex-col focus-visible:outline-none cursor-pointer"
      >
        <div className="px-5 pt-4 pb-3">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl font-medium text-[#171614] group-hover:text-[#154734] transition-colors leading-tight">
              {player.fullName}
            </h3>
            {player.worldTitlesCount > 0 && (
              <span
                className="font-mono tabular-nums text-xs font-medium text-[#154734] shrink-0"
                title="Titoli mondiali vinti"
              >
                {player.worldTitlesCount}× WC
              </span>
            )}
          </div>
          <p className="mt-1 font-display italic text-sm text-[#6E6A61]">
            “{player.nickname}”
          </p>
        </div>

        {/* Visual specimen plate: Dart profile + Jersey */}
        <div className="mx-5 my-2 px-3 py-3 bg-[#F4F1EA] border border-[#E5E0D5] flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <DartDiagram dart={dart} compact showDimensions={false} />
            <p className="mt-1 text-[11px] font-mono tabular-nums text-[#57534C] truncate">
              {dart.brand} · {formatWeight(dart.weightGrams)} · {BARREL_SHAPE_LABELS[dart.shape]}
            </p>
          </div>
          {jersey && (
            <div className="border-l border-[#DDD8CE] pl-3 shrink-0">
              <JerseyIllustration jersey={jersey} size="sm" />
            </div>
          )}
        </div>

        {/* Quantitative specs row (tabular numerals, zero pills) */}
        <div className="px-5 pt-3 pb-3 grid grid-cols-3 gap-2 border-b border-[#EFECE5] text-xs">
          <div>
            <span className="block text-[#6E6A61]">Media TV</span>
            <span className="font-mono tabular-nums font-medium text-[#171614] text-sm">
              {player.highestTvAverage.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="block text-[#6E6A61]">Peso</span>
            <span className="font-mono tabular-nums font-medium text-[#171614] text-sm">
              {formatWeight(dart.weightGrams)}
            </span>
          </div>
          <div>
            <span className="block text-[#6E6A61]">Major</span>
            <span className="font-mono tabular-nums font-medium text-[#171614] text-sm">
              {player.majorTitlesCount}
            </span>
          </div>
        </div>

        {/* Walkout & sponsor footer */}
        <div className="px-5 py-3.5 mt-auto flex items-end justify-between gap-3">
          <div className="min-w-0 text-xs leading-relaxed text-[#57534C]">
            <p className="truncate">
              <span className="text-[#6E6A61]">Walkout:</span>{' '}
              <span className="text-[#171614]">{player.walkout.songTitle}</span>
            </p>
            <p className="truncate">
              <span className="text-[#6E6A61]">Sponsor:</span>{' '}
              <span className="text-[#171614]">{player.sponsors.dartManufacturer}</span>
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#154734] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
            Scheda
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    </article>
  );
};

export const PlayerCard = React.memo(PlayerCardInner);
PlayerCard.displayName = 'PlayerCard';
