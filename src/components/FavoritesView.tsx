import React from 'react';
import { Heart } from 'lucide-react';
import type { Player } from '../types/darts';
import { PlayerCard } from './PlayerCard';

interface FavoritesViewProps {
  players: Player[];
  onSelect: (player: Player) => void;
  onToggleFavorite: (id: string) => void;
  onExploreAll: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  players,
  onSelect,
  onToggleFavorite,
  onExploreAll,
}) => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 min-h-[60vh]">
      <div className="pb-8 border-b border-[#DDD8CE]">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534C]">
          Raccolta Personale
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#171614] tracking-[-0.02em]">
          Giocatori preferiti
        </h1>
        <p className="mt-2 text-sm text-[#57534C]">
          Le schede salvate restano memorizzate nel tuo browser per una consultazione rapida di pesi, setup e walkout song.
        </p>
      </div>

      {players.length === 0 ? (
        <div className="mt-12 bg-[#FFFFFF] border border-[#DDD8CE] p-10 text-center max-w-xl mx-auto">
          <Heart className="w-7 h-7 text-[#6E6A61] mx-auto mb-3" aria-hidden="true" />
          <h2 className="font-display text-xl font-medium text-[#171614]">
            Nessun giocatore salvato
          </h2>
          <p className="mt-2 text-sm text-[#57534C]">
            Premi l’icona del cuore su una qualsiasi scheda giocatore per tenerlo a portata di mano in questa sezione.
          </p>
          <button
            type="button"
            onClick={onExploreAll}
            className="mt-6 px-5 py-2.5 text-sm font-medium bg-[#154734] text-[#F8F6F1] rounded-md hover:bg-[#0E3325] transition-colors cursor-pointer"
          >
            Esplora i giocatori
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              isFavorite
              onSelect={onSelect}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
};
