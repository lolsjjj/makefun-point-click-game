// puzzle.js — the puzzle of the night, as a small state machine.
// Three steps, each solved from the story, in order:
//   1. Brass Key on the desk drawer → the drawer opens, the spare lens is found.
//   2. Spare Lens on the oil lamp → the cracked glass is made whole.
//   3. Oil Can on the oil lamp → the lamp burns, and the light is won.
// Anything else is a gentle refusal: the keeper explains why it won't work.

/** A fresh puzzle: drawer locked, lens unfitted, lamp dark, light unwon. */
export function freshPuzzle() {
  return { drawerOpen: false, lensFitted: false, lampLit: false, won: false };
}

/**
 * Use the held object on a hotspot.
 * Returns { moment, changed } — the dialogue moment to show, and whether
 * the game state moved forward. `puzzle` is mutated on a real solution.
 */
export function useItemOnHotspot(puzzle, itemId, hotspotId) {
  if (hotspotId === 'drawer' && itemId === 'key' && !puzzle.drawerOpen) {
    puzzle.drawerOpen = true;
    return { moment: 'drawerOpen', changed: true, found: 'lens' };
  }
  if (hotspotId === 'lamp' && itemId === 'lens' && puzzle.drawerOpen && !puzzle.lensFitted) {
    puzzle.lensFitted = true;
    return { moment: 'lensFitted', changed: true };
  }
  if (hotspotId === 'lamp' && itemId === 'oil' && puzzle.lensFitted && !puzzle.lampLit) {
    puzzle.lampLit = true;
    puzzle.won = true;
    return { moment: 'lampLit', changed: true };
  }
  // The right object, but the story is not ready for it yet.
  if (hotspotId === 'lamp' && itemId === 'oil' && !puzzle.lensFitted) {
    return { moment: 'lampDark', changed: false };
  }
  if (hotspotId === 'lamp' && itemId === 'lens' && !puzzle.drawerOpen) {
    return { moment: 'lampDark', changed: false };
  }
  if (hotspotId === 'drawer' && itemId === 'key' && puzzle.drawerOpen) {
    return { moment: 'drawerOpen', changed: false };
  }
  return { moment: 'wrongUse', changed: false };
}

/** The dialogue moment for looking at a hotspot with empty hands. */
export function lookAtHotspot(puzzle, hotspotId) {
  switch (hotspotId) {
    case 'drawer':
      return puzzle.drawerOpen ? 'drawerOpen' : 'drawerLocked';
    case 'lamp':
      if (puzzle.lampLit) return 'lampLit';
      if (puzzle.lensFitted) return 'lampReady';
      return 'lampDark';
    case 'window':
      return 'window';
    case 'portrait':
      return 'portrait';
    case 'keeper':
      if (puzzle.lampLit) return 'lampLit';
      if (puzzle.lensFitted) return 'lensFitted';
      if (puzzle.drawerOpen) return 'drawerOpen';
      return 'start';
    default:
      return 'start';
  }
}
