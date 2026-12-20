import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Player } from '../types/darts';
import {
  BARREL_SHAPE_LABELS,
  GRIP_STYLE_LABELS,
  comparePlayersSpec,
  formatWeight,
  getPrimaryDart,
} from '../utils/players';
import { DartDiagram } from './DartDiagram';
import { FlagBadge } from './FlagBadge';
import { JerseyIllustration } from './JerseyIllustration';

interface CompareViewProps {
  players: Player[];
  leftId: string;
  rightId: string;
  onChangeLeft: (id: string) => void;
  onChangeRight: (id: string) => void;
  onOpenPlayer: (player: Player) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  players,
  leftId,
  rightId,
  onChangeLeft,
  onChangeRight,
  onOpenPlayer,
}) => {
  const left = players.find((p) => p.id === leftId) ?? players[0];
  const right = players.find((p) => p.id === rightId) ?? players[1];
  const dartL = getPrimaryDart(left);
  const dartR = getPrimaryDart(right);
  const delta = comparePlayersSpec(left, right);

  const sortedOptions = [...players].sort((a, b) => a.fullName.localeCompare(b.fullName, 'it'));

  const rows: {
    label: string;
    leftVal: string;
    rightVal: string;
    highlight?: 'left' | 'right' | 'none';
    mono?: boolean;
  }[] = [
    {
      label: 'Media 3 freccette (Record TV)',
      leftVal: left.highestTvAverage.toFixed(2),
      rightVal: right.highestTvAverage.toFixed(2),
      highlight: delta.averageDelta > 0 ? 'left' : delta.averageDelta < 0 ? 'right' : 'none',
      mono: true,
    },
    {
      label: 'Titoli mondiali (PDC / BDO)',
      leftVal: String(left.worldTitlesCount),
      rightVal: String(right.worldTitlesCount),
      highlight:
        delta.worldTitlesDelta > 0 ? 'left' : delta.worldTitlesDelta < 0 ? 'right' : 'none',
      mono: true,
    },
    {
      label: 'Titoli Major totali',
      leftVal: String(left.majorTitlesCount),
      rightVal: String(right.majorTitlesCount),
      highlight:
        delta.majorTitlesDelta > 0 ? 'left' : delta.majorTitlesDelta < 0 ? 'right' : 'none',
      mono: true,
    },
    {
      label: '9-Darter televisivi',
      leftVal: String(left.tvNineDarters),
      rightVal: String(right.tvNineDarters),
      highlight:
        delta.nineDartersDelta > 0 ? 'left' : delta.nineDartersDelta < 0 ? 'right' : 'none',
      mono: true,
    },
    {
      label: 'Casa freccette & modello',
      leftVal: `${dartL.brand} ${dartL.model}`,
      rightVal: `${dartR.brand} ${dartR.model}`,
    },
    {
      label: 'Peso freccette attuale',
      leftVal: formatWeight(dartL.weightGrams),
      rightVal: formatWeight(dartR.weightGrams),
      mono: true,
    },
    {
      label: 'Lunghezza × Diametro',
      leftVal: `${dartL.lengthMm.toFixed(1)} × ${dartL.diameterMm.toFixed(2)} mm`,
      rightVal: `${dartR.lengthMm.toFixed(1)} × ${dartR.diameterMm.toFixed(2)} mm`,
      mono: true,
    },
    {
      label: 'Forma & Grip fusto',
      leftVal: `${BARREL_SHAPE_LABELS[dartL.shape]} · ${GRIP_STYLE_LABELS[dartL.grip]}`,
      rightVal: `${BARREL_SHAPE_LABELS[dartR.shape]} · ${GRIP_STYLE_LABELS[dartR.grip]}`,
    },
    {
      label: 'Tungsteno',
      leftVal: `${dartL.tungstenPct}%`,
      rightVal: `${dartR.tungstenPct}%`,
      mono: true,
    },
    {
      label: 'Punta',
      leftVal: dartL.pointType,
      rightVal: dartR.pointType,
    },
    {
      label: 'Asticella & Aletta',
      leftVal: `${dartL.shaft} / ${dartL.flight}`,
      rightVal: `${dartR.shaft} / ${dartR.flight}`,
    },
    {
      label: 'Walkout song',
      leftVal: `${left.walkout.songTitle} (${left.walkout.artist})`,
      rightVal: `${right.walkout.songTitle} (${right.walkout.artist})`,
    },
    {
      label: 'Sponsor principale',
      leftVal: left.sponsors.mainSponsor,
      rightVal: right.sponsors.mainSponsor,
    },
    {
      label: 'Produttori passati',
      leftVal: left.sponsors.pastManufacturers.join(', ') || '—',
      rightVal: right.sponsors.pastManufacturers.join(', ') || '—',
    },
  ];

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
      <div className="pb-8 border-b border-[#DDD8CE] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534C]">
            Faccia a faccia tecnico
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#171614] tracking-[-0.02em]">
            Confronto giocatori e freccette
          </h1>
        </div>
        <p className="text-sm text-[#57534C] max-w-[46ch]">
          Affianca due protagonisti per confrontare peso, geometria del fusto, media nei tre lanci, palmarès, maglia e walkout song.
        </p>
      </div>

      {/* Selector Pair */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { side: 'left' as const, player: left, onChange: onChangeLeft, label: 'Primo giocatore' },
          { side: 'right' as const, player: right, onChange: onChangeRight, label: 'Secondo giocatore' },
        ].map(({ side, player, onChange, label }) => {
          const dart = getPrimaryDart(player);
          return (
            <div key={side} className="bg-[#FFFFFF] border border-[#DDD8CE] p-6">
              <label
                htmlFor={`compare-${side}`}
                className="block text-xs font-medium text-[#57534C] mb-1.5"
              >
                {label}
              </label>
              <select
                id={`compare-${side}`}
                value={player.id}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-11 px-3 bg-[#F8F6F1] border border-[#C8C1B2] rounded-md text-sm font-medium text-[#171614] cursor-pointer"
              >
                {sortedOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.fullName} — {opt.nationalityName} ({formatWeight(getPrimaryDart(opt).weightGrams)})
                  </option>
                ))}
              </select>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#57534C]">
                    <FlagBadge code={player.nationalityCode} size="sm" />
                    <span>{player.nationalityName}</span>
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-medium text-[#171614] truncate">
                    {player.fullName}
                  </h2>
                  <p className="font-display italic text-sm text-[#154734]">“{player.nickname}”</p>
                  <button
                    type="button"
                    onClick={() => onOpenPlayer(player)}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#154734] hover:underline cursor-pointer"
                  >
                    Apri scheda completa
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                {player.jerseys[0] && (
                  <JerseyIllustration jersey={player.jerseys[0]} size="md" />
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[#EFECE5] bg-[#F4F1EA] px-3 py-3 border">
                <DartDiagram dart={dart} showDimensions />
              </div>
            </div>
          );
        })}
      </div>

      {/* Head-to-head specification table */}
      <div className="mt-8 bg-[#FFFFFF] border border-[#DDD8CE] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-[#DDD8CE] bg-[#F4F1EA] text-xs font-medium text-[#57534C]">
              <th className="px-5 py-3.5 w-[38%] text-[#171614] font-semibold">
                {left.fullName}
              </th>
              <th className="px-4 py-3.5 w-[24%] text-center uppercase tracking-[0.08em]">
                Parametro
              </th>
              <th className="px-5 py-3.5 w-[38%] text-right text-[#171614] font-semibold">
                {right.fullName}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFECE5] text-sm">
            {rows.map((row) => (
              <tr key={row.label} className="hover:bg-[#F8F6F1]/60">
                <td
                  className={`px-5 py-3.5 ${row.mono ? 'font-mono tabular-nums' : ''} ${
                    row.highlight === 'left'
                      ? 'font-semibold text-[#154734]'
                      : 'text-[#171614]'
                  }`}
                >
                  {row.leftVal}
                </td>
                <td className="px-4 py-3.5 text-center text-xs text-[#6E6A61] font-medium">
                  {row.label}
                </td>
                <td
                  className={`px-5 py-3.5 text-right ${row.mono ? 'font-mono tabular-nums' : ''} ${
                    row.highlight === 'right'
                      ? 'font-semibold text-[#154734]'
                      : 'text-[#171614]'
                  }`}
                >
                  {row.rightVal}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
