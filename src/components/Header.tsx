import React from 'react';
import type { ViewMode } from '../types/darts';

interface HeaderProps {
  activeView: ViewMode;
  favoritesCount: number;
  onNavigate: (view: ViewMode) => void;
  onOpenRandom: () => void;
}

const NAV_ITEMS: { id: ViewMode; label: string }[] = [
  { id: 'players', label: 'Giocatori' },
  { id: 'nations', label: 'Nazioni' },
  { id: 'tournaments', label: 'Tornei' },
  { id: 'compare', label: 'Confronto' },
  { id: 'favorites', label: 'Preferiti' },
];

export const Header: React.FC<HeaderProps> = ({
  activeView,
  favoritesCount,
  onNavigate,
  onOpenRandom,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#F8F6F1] border-b border-[#DDD8CE]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('players')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#171614] hover:text-[#154734] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Archivio 180
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534C]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#171614] font-semibold'
                    : 'text-[#57534C] hover:text-[#171614]'
                }`}
              >
                {item.label}
                {item.id === 'favorites' && favoritesCount > 0 ? ` (${favoritesCount})` : ''}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#154734]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenRandom}
            className="px-4 py-2 text-xs sm:text-sm font-medium bg-[#154734] text-[#F8F6F1] rounded-md hover:bg-[#0E3325] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Scheda casuale
          </button>
        </div>
      </div>

      {/* Mobile navigation strip (keeps total sticky header concise) */}
      <nav
        aria-label="Navigazione mobile"
        className="md:hidden flex items-center justify-between gap-1 overflow-x-auto border-t border-[#DDD8CE] bg-[#F8F6F1] px-2 h-11"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`h-full px-2 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#154734] text-[#171614] font-semibold'
                  : 'border-transparent text-[#57534C]'
              }`}
            >
              {item.label}
              {item.id === 'favorites' && favoritesCount > 0 ? ` (${favoritesCount})` : ''}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
