import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, Heart, Music, ShieldCheck, Trophy, X } from 'lucide-react';
import type { Player } from '../types/darts';
import {
  BARREL_SHAPE_LABELS,
  GRIP_STYLE_LABELS,
  calculateAge,
  formatItalianDate,
  formatWeight,
  getPlayerCareerBenchmark,
} from '../utils/players';
import { DartDiagram } from './DartDiagram';
import { FlagBadge } from './FlagBadge';
import { JerseyIllustration } from './JerseyIllustration';

interface PlayerDossierModalProps {
  player: Player;
  allPlayers: Player[];
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onCompareWith: (id: string) => void;
}

export const PlayerDossierModal: React.FC<PlayerDossierModalProps> = ({
  player,
  allPlayers,
  isFavorite,
  onClose,
  onToggleFavorite,
  onCompareWith,
}) => {
  const [selectedDartId, setSelectedDartId] = useState(
    player.darts.find((d) => d.isCurrent)?.id ?? player.darts[0]?.id,
  );
  const [selectedJerseyId, setSelectedJerseyId] = useState(player.jerseys[0]?.id);

  useEffect(() => {
    setSelectedDartId(player.darts.find((d) => d.isCurrent)?.id ?? player.darts[0]?.id);
    setSelectedJerseyId(player.jerseys[0]?.id);
  }, [player]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const activeDart =
    player.darts.find((d) => d.id === selectedDartId) ?? player.darts[0];
  const activeJersey =
    player.jerseys.find((j) => j.id === selectedJerseyId) ?? player.jerseys[0];
  const benchmark = getPlayerCareerBenchmark(player, allPlayers);
  const age = calculateAge(player.birthDate, player.deathDate);

  const maxAvgScale = 126;
  const minAvgScale = 95;
  const playerAvgPct = Math.max(
    4,
    Math.min(100, ((player.highestTvAverage - minAvgScale) / (maxAvgScale - minAvgScale)) * 100),
  );
  const archiveAvgPct = Math.max(
    4,
    Math.min(100, ((benchmark.archiveAveragePeak - minAvgScale) / (maxAvgScale - minAvgScale)) * 100),
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F8F6F1] overflow-y-auto subtle-scroll flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-player-title"
    >
      {/* Sticky Dossier Top Bar */}
      <div className="sticky top-0 z-20 bg-[#F8F6F1] border-b border-[#DDD8CE] shrink-0">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 text-xs text-[#57534C]">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 -ml-2 text-xs font-medium text-[#171614] hover:bg-[#EFECE5] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span aria-hidden="true">←</span>
              Torna
            </button>
            <span className="text-[#C8C1B2] hidden sm:inline" aria-hidden="true">|</span>
            <FlagBadge code={player.nationalityCode} size="md" />
            <span className="truncate font-medium text-[#171614]">{player.nationalityName}</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="shrink-0 hidden sm:inline">{player.tourOrg}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onCompareWith(player.id)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#C8C1B2] rounded-md text-[#171614] hover:bg-[#EFECE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
              Confronta
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(player.id)}
              aria-pressed={isFavorite}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isFavorite
                  ? 'border-[#9B1C1C] bg-[#9B1C1C] text-[#FFFFFF]'
                  : 'border-[#C8C1B2] text-[#171614] hover:bg-[#EFECE5]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
              {isFavorite ? 'Salvato' : 'Salva'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi scheda"
              className="p-2 text-[#57534C] hover:text-[#171614] hover:bg-[#EFECE5] rounded-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Dossier Content */}
      <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10 space-y-10">
          {/* Identity Header */}
          <header className="pb-7 border-b border-[#DDD8CE]">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#57534C]">
              {player.status === 'legend' ? 'Leggenda della Pedana' : 'Giocatore Attivo'} · {player.eraActive}
              {player.currentRanking != null ? ` · Ranking PDC #${player.currentRanking}` : ''}
            </p>
            <h2
              id="dossier-player-title"
              className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#171614] tracking-[-0.02em]"
            >
              {player.fullName}
            </h2>
            <p className="mt-1 font-display italic text-xl text-[#154734]">
              “{player.nickname}”
            </p>

            {/* Quick biographical metadata line */}
            <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#E5E0D5] text-xs">
              <div>
                <dt className="text-[#6E6A61]">Città di origine</dt>
                <dd className="mt-0.5 font-medium text-[#171614]">{player.city}</dd>
              </div>
              <div>
                <dt className="text-[#6E6A61]">{player.deathDate ? 'Nascita – Scomparsa' : 'Data di nascita'}</dt>
                <dd className="mt-0.5 font-medium text-[#171614]">
                  {formatItalianDate(player.birthDate)}
                  {player.deathDate ? ` (${age} anni)` : ` (${age} anni)`}
                </dd>
              </div>
              <div>
                <dt className="text-[#6E6A61]">Mano di lancio</dt>
                <dd className="mt-0.5 font-medium text-[#171614]">{player.hand}</dd>
              </div>
              <div>
                <dt className="text-[#6E6A61]">Chiusura firma</dt>
                <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#171614]">
                  {player.signatureCheckout ?? '—'}
                </dd>
              </div>
            </dl>
          </header>

          {/* SECTION 1: Statistiche Chiave & Media 3 Lanci */}
          <section aria-labelledby="section-stats">
            <div className="flex items-baseline justify-between gap-4 mb-4">
              <h3 id="section-stats" className="font-display text-2xl font-medium text-[#171614]">
                Statistiche chiave
              </h3>
              <span className="text-xs font-mono tabular-nums text-[#57534C]">
                #{benchmark.averageRankPosition} media TV nell’archivio
              </span>
            </div>

            <div className="bg-[#FFFFFF] border border-[#DDD8CE] p-5 sm:p-6 space-y-6">
              {/* Primary 3-Dart Average bar vs Archive Mean */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#57534C]">
                      Media nei tre lanci (Record TV)
                    </p>
                    <p className="mt-1 font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-[#171614]">
                      {player.highestTvAverage.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-left sm:text-right text-xs text-[#57534C]">
                    <p className="font-mono tabular-nums">
                      Media archivio: <strong className="text-[#171614]">{benchmark.archiveAveragePeak.toFixed(2)}</strong>
                    </p>
                    <p
                      className={`font-mono tabular-nums font-medium mt-0.5 ${
                        benchmark.averageDeltaVsArchive >= 0 ? 'text-[#154734]' : 'text-[#57534C]'
                      }`}
                    >
                      {benchmark.averageDeltaVsArchive >= 0 ? '+' : ''}
                      {benchmark.averageDeltaVsArchive.toFixed(2)} rispetto alla media dei campioni
                    </p>
                  </div>
                </div>
                {/* Simple quantitative scale bar */}
                <div className="relative h-3 bg-[#EFECE5] border border-[#DDD8CE] mt-3">
                  <div
                    className="h-full bg-[#154734] transition-all duration-300"
                    style={{ width: `${playerAvgPct}%` }}
                  />
                  <div
                    className="absolute top-[-4px] bottom-[-4px] w-[2px] bg-[#9B1C1C]"
                    style={{ left: `${archiveAvgPct}%` }}
                    title={`Media archivio: ${benchmark.archiveAveragePeak.toFixed(2)}`}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#6E6A61] mt-1.5">
                  <span>95.00</span>
                  <span>Linea rossa = media archivio ({benchmark.archiveAveragePeak.toFixed(2)})</span>
                  <span>126.00</span>
                </div>
              </div>

              {/* 4 Key metrics grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-5 border-t border-[#EFECE5]">
                <div>
                  <p className="text-xs text-[#6E6A61]">Titoli mondiali</p>
                  <p className="mt-1 font-mono tabular-nums text-2xl font-medium text-[#171614]">
                    {player.worldTitlesCount}
                  </p>
                  <p className="text-[11px] text-[#57534C]">PDC / BDO</p>
                </div>
                <div>
                  <p className="text-xs text-[#6E6A61]">Titoli Major totali</p>
                  <p className="mt-1 font-mono tabular-nums text-2xl font-medium text-[#171614]">
                    {player.majorTitlesCount}
                  </p>
                  <p className="text-[11px] text-[#57534C]">Tornei principali</p>
                </div>
                <div>
                  <p className="text-xs text-[#6E6A61]">9-Darter in TV</p>
                  <p className="mt-1 font-mono tabular-nums text-2xl font-medium text-[#171614]">
                    {player.tvNineDarters}
                  </p>
                  <p className="text-[11px] text-[#57534C]">Partite perfette</p>
                </div>
                <div>
                  <p className="text-xs text-[#6E6A61]">Picco ranking</p>
                  <p className="mt-1 text-base font-medium text-[#171614] leading-snug">
                    {player.peakRanking ?? 'N/D'}
                  </p>
                  {player.currentRanking != null && (
                    <p className="text-[11px] font-mono tabular-nums text-[#57534C]">
                      Attuale: #{player.currentRanking}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: Palmarès e Titoli Importanti */}
          <section aria-labelledby="section-palmares">
            <div className="flex items-center gap-2.5 mb-4">
              <Trophy className="w-5 h-5 text-[#154734]" aria-hidden="true" />
              <h3 id="section-palmares" className="font-display text-2xl font-medium text-[#171614]">
                Palmarès e titoli importanti
              </h3>
            </div>

            {player.majorTitles.length > 0 ? (
              <div className="bg-[#FFFFFF] border border-[#DDD8CE] overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#DDD8CE] bg-[#F4F1EA] text-xs font-medium text-[#57534C]">
                      <th className="px-5 py-3">Competizione</th>
                      <th className="px-5 py-3">Edizioni / Anni</th>
                      <th className="px-5 py-3 text-right">Titoli</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE5] text-sm">
                    {player.majorTitles.map((item) => (
                      <tr key={`${item.title}-${item.years}`} className="hover:bg-[#F8F6F1]/70">
                        <td className="px-5 py-3.5 font-medium text-[#171614]">{item.title}</td>
                        <td className="px-5 py-3.5 text-[#57534C] font-mono tabular-nums text-xs sm:text-sm">
                          {item.years}
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono tabular-nums font-semibold text-[#154734]">
                          {item.count > 0
                            ? item.count
                            : /finalist/i.test(item.title)
                              ? 'Finalista'
                              : /order of merit|plurivincitore/i.test(`${item.title} ${item.years}`)
                                ? 'Titolo'
                                : /record|9-darter|1ª vittoria|wdf world #1/i.test(item.title)
                                  ? 'Record'
                                  : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-[#57534C] bg-[#FFFFFF] border border-[#DDD8CE] p-5">
                Nessun titolo major televisivo PDC registrato ad oggi.
              </p>
            )}
          </section>

          {/* SECTION 3: Freccette attuali e passate (Interactive Technical Blueprint) */}
          <section aria-labelledby="section-darts">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3 id="section-darts" className="font-display text-2xl font-medium text-[#171614]">
                Freccette attuali e passate
              </h3>
              <span className="text-xs text-[#57534C]">
                {player.darts.length}{' '}
                {player.darts.length === 1 ? 'assetto archiviato' : 'assetti archiviati'}
              </span>
            </div>

            {/* Selector tabs for current vs historical darts */}
            {player.darts.length > 1 && (
              <div
                className="flex flex-wrap gap-2 mb-4"
                role="tablist"
                aria-label="Seleziona modello di freccette"
              >
                {player.darts.map((dart) => {
                  const selected = dart.id === activeDart.id;
                  return (
                    <button
                      key={dart.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedDartId(dart.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#154734] text-[#F8F6F1]'
                          : 'bg-[#FFFFFF] text-[#57534C] border border-[#C8C1B2] hover:text-[#171614]'
                      }`}
                    >
                      {dart.isCurrent ? 'Attuali · ' : 'Storiche · '}
                      {dart.brand} {formatWeight(dart.weightGrams)} ({dart.period.split(' ')[0]})
                    </button>
                  );
                })}
              </div>
            )}

            <div className="bg-[#FFFFFF] border border-[#DDD8CE]">
              {/* Blueprint visual header */}
              <div className="px-5 sm:px-7 pt-6 pb-5 bg-[#F4F1EA] border-b border-[#E5E0D5]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <div>
                    <p className="text-xs font-medium text-[#154734]">
                      {activeDart.isCurrent ? 'Assetto attuale' : 'Assetto storico'} · {activeDart.period}
                    </p>
                    <h4 className="font-display text-xl font-medium text-[#171614] mt-0.5">
                      {activeDart.brand} — {activeDart.model}
                    </h4>
                  </div>
                  <p className="font-mono tabular-nums text-lg font-semibold text-[#171614]">
                    {formatWeight(activeDart.weightGrams)}
                  </p>
                </div>
                <DartDiagram dart={activeDart} showDimensions />
              </div>

              {/* Technical specification dl */}
              <dl className="px-5 sm:px-7 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 text-sm">
                <div>
                  <dt className="text-xs text-[#6E6A61]">Peso e varianti</dt>
                  <dd className="mt-1 font-medium text-[#171614] font-mono tabular-nums">
                    {formatWeight(activeDart.weightGrams)}
                    {activeDart.otherWeightsUsed && (
                      <span className="block font-sans text-xs font-normal text-[#57534C] mt-0.5">
                        {activeDart.otherWeightsUsed}
                      </span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6E6A61]">Materiale & Dimensioni</dt>
                  <dd className="mt-1 font-mono tabular-nums font-medium text-[#171614]">
                    {activeDart.tungstenPct}% Tungsteno · {activeDart.lengthMm.toFixed(1)} × {activeDart.diameterMm.toFixed(2)} mm
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6E6A61]">Forma & Grip del fusto</dt>
                  <dd className="mt-1 font-medium text-[#171614]">
                    {BARREL_SHAPE_LABELS[activeDart.shape]} · {GRIP_STYLE_LABELS[activeDart.grip]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6E6A61]">Punta (Point)</dt>
                  <dd className="mt-1 font-medium text-[#171614]">{activeDart.pointType}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6E6A61]">Asticella (Shaft)</dt>
                  <dd className="mt-1 font-medium text-[#171614]">{activeDart.shaft}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6E6A61]">Aletta (Flight)</dt>
                  <dd className="mt-1 font-medium text-[#171614]">{activeDart.flight}</dd>
                </div>
              </dl>

              <div className="px-5 sm:px-7 pb-6 pt-4 border-t border-[#EFECE5] text-sm leading-relaxed text-[#57534C]">
                <p>
                  <strong className="font-medium text-[#171614]">Note tecniche:</strong>{' '}
                  {activeDart.notes}
                </p>
                <p className="mt-2">
                  <strong className="font-medium text-[#171614]">Stile di lancio:</strong>{' '}
                  {player.throwStyleNote}
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 4: Maglia da gara & Walkout Song */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Maglia */}
            <section aria-labelledby="section-jersey" className="bg-[#FFFFFF] border border-[#DDD8CE] p-6 flex flex-col">
              <h3 id="section-jersey" className="font-display text-xl font-medium text-[#171614]">
                Maglia da gara
              </h3>
              {player.jerseys.length > 1 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {player.jerseys.map((j) => (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => setSelectedJerseyId(j.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer transition-colors ${
                        j.id === activeJersey.id
                          ? 'bg-[#154734] text-[#F8F6F1]'
                          : 'bg-[#EFECE5] text-[#57534C] hover:text-[#171614]'
                      }`}
                    >
                      {j.era}
                    </button>
                  ))}
                </div>
              )}

              <div className="my-5 py-5 bg-[#F4F1EA] border border-[#E5E0D5] flex items-center justify-center">
                <JerseyIllustration jersey={activeJersey} size="lg" />
              </div>

              <p className="text-xs font-mono text-[#6E6A61]">{activeJersey.era}</p>
              <h4 className="font-medium text-[#171614] mt-0.5">{activeJersey.label}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#57534C] flex-1">
                {activeJersey.description}
              </p>

              <div className="mt-4 pt-3 border-t border-[#EFECE5] flex items-center gap-3 text-xs text-[#57534C]">
                <span>Colori:</span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-3.5 h-3.5 border border-[#171614]/20 inline-block"
                    style={{ backgroundColor: activeJersey.primaryColor }}
                  />
                  <span
                    className="w-3.5 h-3.5 border border-[#171614]/20 inline-block"
                    style={{ backgroundColor: activeJersey.secondaryColor }}
                  />
                  <span
                    className="w-3.5 h-3.5 border border-[#171614]/20 inline-block"
                    style={{ backgroundColor: activeJersey.accentColor }}
                  />
                </span>
              </div>
            </section>

            {/* Walkout & Sponsor */}
            <div className="flex flex-col gap-6">
              <section aria-labelledby="section-walkout" className="bg-[#FFFFFF] border border-[#DDD8CE] p-6">
                <div className="flex items-center gap-2 text-[#154734] mb-3">
                  <Music className="w-4 h-4" aria-hidden="true" />
                  <h3 id="section-walkout" className="font-display text-xl font-medium text-[#171614]">
                    Walkout song
                  </h3>
                </div>
                <p className="font-display text-2xl font-medium text-[#171614] leading-tight">
                  “{player.walkout.songTitle}”
                </p>
                <p className="mt-1 text-sm text-[#57534C]">
                  {player.walkout.artist}
                  {player.walkout.year ? ` · ${player.walkout.year}` : ''}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#57534C]">
                  {player.walkout.stageNote}
                </p>
                {player.walkout.previousSongs && player.walkout.previousSongs.length > 0 && (
                  <p className="mt-3 pt-3 border-t border-[#EFECE5] text-xs text-[#6E6A61]">
                    <strong className="text-[#171614]">In passato:</strong>{' '}
                    {player.walkout.previousSongs.join(' · ')}
                  </p>
                )}
              </section>

              <section aria-labelledby="section-sponsors" className="bg-[#FFFFFF] border border-[#DDD8CE] p-6 flex-1">
                <div className="flex items-center gap-2 text-[#154734] mb-3">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <h3 id="section-sponsors" className="font-display text-xl font-medium text-[#171614]">
                    Sponsor e fornitori
                  </h3>
                </div>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#6E6A61]">Casa freccette attuale</dt>
                    <dd className="font-medium text-[#171614]">{player.sponsors.dartManufacturer}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6E6A61]">Sponsor principale</dt>
                    <dd className="font-medium text-[#171614]">{player.sponsors.mainSponsor}</dd>
                  </div>
                  {player.sponsors.otherSponsors.length > 0 && (
                    <div>
                      <dt className="text-xs text-[#6E6A61]">Altri partner</dt>
                      <dd className="text-[#171614]">{player.sponsors.otherSponsors.join(' · ')}</dd>
                    </div>
                  )}
                  {player.sponsors.pastManufacturers.length > 0 && (
                    <div className="pt-2 border-t border-[#EFECE5]">
                      <dt className="text-xs text-[#6E6A61]">Produttori del passato</dt>
                      <dd className="text-[#57534C]">
                        {player.sponsors.pastManufacturers.join(' · ')}
                      </dd>
                    </div>
                  )}
                </dl>
              </section>
            </div>
          </div>

          {/* SECTION 5: Biografia & Curiosità */}
          <section aria-labelledby="section-bio" className="pt-6 border-t border-[#DDD8CE]">
            <h3 id="section-bio" className="font-display text-2xl font-medium text-[#171614] mb-4">
              Profilo biografico
            </h3>
            <p className="text-[15px] leading-[1.75] text-[#292524] max-w-[68ch] first-letter:font-display first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#154734]">
              {player.bio}
            </p>

            {player.curiosities.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#E5E0D5]">
                <h4 className="text-xs font-medium uppercase tracking-[0.12em] text-[#57534C] mb-3">
                  Curiosità e record
                </h4>
                <ul className="space-y-2 text-sm leading-relaxed text-[#57534C] max-w-[68ch]">
                  {player.curiosities.map((note) => (
                    <li key={note} className="flex gap-2.5">
                      <span className="text-[#154734] font-bold shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
      </div>
    </div>
  );
};
