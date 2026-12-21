import React, { useState } from 'react';
import type { ArchiveSummary } from '../utils/players';
import { formatWeight } from '../utils/players';

interface HeroSectionProps {
  summary: ArchiveSummary;
  onExplore: () => void;
  onOpenNations: () => void;
}

const HERO_IMG = '/src/assets/images/hero_dartboard_stage_1797782122392.jpg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  summary,
  onExplore,
  onOpenNations,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="border-b border-[#DDD8CE] bg-[#F8F6F1]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8 lg:pt-14 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial copy column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534C] mb-4">
              Almanacco Tecnico · Freccette Steel-Tip
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.08] font-medium text-[#171614] tracking-[-0.02em] [text-wrap:balance]">
              Ogni giocatore, la sua nazione e il suo assetto sulla pedana.
            </h1>
            <p className="mt-5 text-[15px] sm:text-base leading-[1.68] text-[#57534C] max-w-[54ch]">
              Un catalogo completo dedicato agli appassionati di freccette: profili divisi per nazionalità, schemi tecnici delle freccette usate oggi e in passato, pesi, forme del fusto, sponsor, maglie da gara, walkout song e palmarès.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplore}
                className="px-6 py-3 text-sm font-medium bg-[#154734] text-[#F8F6F1] rounded-md hover:bg-[#0E3325] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sfoglia i giocatori
              </button>
              <button
                type="button"
                onClick={onOpenNations}
                className="px-6 py-3 text-sm font-medium text-[#171614] border border-[#C8C1B2] rounded-md hover:bg-[#EFECE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Atlante per nazione
              </button>
            </div>
          </div>

          {/* Focal editorial photograph */}
          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] overflow-hidden border border-[#DDD8CE] bg-[#241E19]">
            {!imgFailed ? (
              <img
                src={HERO_IMG}
                alt="Bersaglio professionale in fibra di sisal illuminato in sala torneo con tre freccette nel triplo 20"
                referrerPolicy="no-referrer"
                decoding="async"
                fetchPriority="high"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#154734] via-[#1C1917] to-[#451A1A] p-8 text-center">
                <span className="font-display text-2xl text-[#F8F6F1]">Archivio 180</span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-5 pt-10 pb-4">
              <p className="font-display italic text-xs sm:text-sm text-[#F8F6F1]">
                Tavola 01 — Bersaglio regolamentare in sisal e raggruppamento nel settore triplo 20.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column archival summary strip */}
        <div className="mt-10 pt-7 border-t border-[#DDD8CE] grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs text-[#6E6A61] tracking-[0.08em] uppercase">Giocatori schedati</p>
            <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#171614]">
              {summary.totalPlayers}
            </p>
            <p className="mt-0.5 text-xs text-[#57534C]">in {summary.totalNations} nazioni</p>
          </div>
          <div>
            <p className="text-xs text-[#6E6A61] tracking-[0.08em] uppercase">Set di freccette</p>
            <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#171614]">
              {summary.totalDartSetups}
            </p>
            <p className="mt-0.5 text-xs text-[#57534C]">modelli attuali e storici</p>
          </div>
          <div>
            <p className="text-xs text-[#6E6A61] tracking-[0.08em] uppercase">Titoli mondiali</p>
            <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#171614]">
              {summary.totalWorldTitles}
            </p>
            <p className="mt-0.5 text-xs text-[#57534C]">{summary.totalNineDarters} chiusure da 9 in TV</p>
          </div>
          <div>
            <p className="text-xs text-[#6E6A61] tracking-[0.08em] uppercase">Media peso · 3-Dart Avg</p>
            <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#171614]">
              {formatWeight(summary.averageWeight)}
            </p>
            <p className="mt-0.5 text-xs text-[#57534C] font-mono tabular-nums">
              picco medio {summary.averageThreeDartPeak.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
