import { BRITISH_PLAYERS } from './players_british';
import { BRITISH_PLAYERS_MORE } from './players_british_more';
import { WORLD_PLAYERS } from './players_world';
import { WORLD_PLAYERS_MORE } from './players_world_more';
import { WC_UK_PLAYERS } from './players_wc_uk';
import { WC_EU_PLAYERS } from './players_wc_eu';
import { WC_EU_MORE_PLAYERS } from './players_wc_eu_more';
import { WC_WORLD_ASIA_PLAYERS } from './players_wc_world_asia';
import { WC_WORLD_AMERICAS_OCEANIA_PLAYERS } from './players_wc_world_americas_oceania';
import { NATIONS, NATION_MAP } from './nations';
import type { Player } from '../types/darts';

export const ALL_PLAYERS: Player[] = [
  ...BRITISH_PLAYERS,
  ...BRITISH_PLAYERS_MORE,
  ...WORLD_PLAYERS,
  ...WORLD_PLAYERS_MORE,
  ...WC_UK_PLAYERS,
  ...WC_EU_PLAYERS,
  ...WC_EU_MORE_PLAYERS,
  ...WC_WORLD_ASIA_PLAYERS,
  ...WC_WORLD_AMERICAS_OCEANIA_PLAYERS,
];

export { NATIONS, NATION_MAP };

export function getPlayerById(id: string): Player | undefined {
  return ALL_PLAYERS.find((p) => p.id === id);
}

export function getCurrentDart(player: Player) {
  return player.darts.find((d) => d.isCurrent) ?? player.darts[0];
}
