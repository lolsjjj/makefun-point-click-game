// shots.js — screenshot presets for the game's own maker.
// Opening the game with ?shot=2, ?shot=3 or ?shot=4 shows a later moment
// of the same game, so its screenshots can show the story as it unfolds.
// The presets only play the game forward through its real puzzle steps.

import { useItemOnHotspot } from './puzzle.js';
import { addItem } from './inventory.js';

/**
 * Read the ?shot= number from the page's address, if the maker asked
 * for one. Shot 1 is the opening, and any other value means the opening.
 */
export function requestedShot() {
  const shot = Number(new URLSearchParams(window.location.search).get('shot'));
  return shot >= 1 && shot <= 4 ? shot : 1;
}

/**
 * Play the game forward to the moment a shot shows, using the same
 * puzzle steps a player would take. Returns the dialogue moment the
 * shot should open on.
 */
export function applyShot(puzzle, inventory, shot) {
  if (shot === 1) return 'start';
  // Shot 2: the drawer is open and the spare lens has been found.
  useItemOnHotspot(puzzle, 'key', 'drawer');
  addItem(inventory, 'lens');
  if (shot === 2) return 'drawerOpen';
  // Shot 3: the lens is fitted to the lamp, waiting for oil.
  useItemOnHotspot(puzzle, 'lens', 'lamp');
  if (shot === 3) return 'lensFitted';
  // Shot 4: the lamp is lit and the light is won.
  useItemOnHotspot(puzzle, 'oil', 'lamp');
  return 'lampLit';
}
