// dialogue.js — everything Elias the keeper says, and what he remembers.
// The keeper is the game's memory: his lines change as the player solves
// each step, and he never repeats a line he has already moved past.

/** Every line the keeper can say, keyed by the moment in the story. */
export const keeperLines = {
  start: [
    "Storm's coming in off the black water, and my lamp's gone dark. Forty years I've kept this light — I won't lose a ship tonight.",
    "The lamp needs oil and a lens, and the spare lens is locked in that desk drawer. I hid the key somewhere... ah, in your satchel, of course.",
    "My father kept this light before me. His portrait watches the room — he never let a ship down, and neither will I.",
  ],
  drawerLocked: [
    "That drawer is locked tight. The brass key in your satchel should open it — if I remember right, and I usually do.",
    "No use forcing it. Use the key, gentle-like. The lock is older than you are.",
  ],
  drawerOpen: [
    "The spare lens! I'd forgotten it was in there. Fit it to the lamp, quick — the ships won't wait for an old man's memory.",
    "Careful with that lens, it's the last spare on the Point. It goes on the lamp, right where the glass is cracked.",
  ],
  lensFitted: [
    "The lens sits true. Now the oil — a lamp without oil is just a pretty jar. Pour it in, then we'll see her burn.",
    "One step left, friend. Oil in the lamp, and Greyhook Point shines again.",
  ],
  lampLit: [
    "She burns! Look at her go — the beam's already out over the water. The ships will see it. They'll all see it.",
  ],
  wrongUse: [
    "That won't do any good there. Think, friend — what does this thing actually need?",
    "No, no. A tool's only clever when it's used where it belongs.",
  ],
  portrait: [
    "That's my father, keeper before me. He lit this lamp through the great storm of '89, with the sea coming over the rocks.",
    "Father always said: a lighthouse is a promise. You don't break a promise to the sea.",
  ],
  window: [
    "Out there, past the rain — there's a ship, and she's running blind. Every minute the lamp stays dark, she drifts closer to the rocks.",
    "The sea doesn't forgive a dark lighthouse. Light her, and that ship turns for home.",
  ],
  lampDark: [
    "The lamp's cold and dark. She needs her lens fitted first, then oil — in that order, or the flame won't hold.",
    "Don't strike a match yet. Lens first, then oil. A keeper does things in their proper order.",
  ],
  lampReady: [
    "Lens fitted, glass sound. Now pour the oil in — she'll be ready to burn.",
  ],
};

/**
 * Pick the keeper's line for a moment, remembering which lines of a
 * scene he has already said so he walks forward through the story.
 * `memory` is the set of line keys already spoken, kept by main.js.
 */
export function keeperLineFor(moment, memory) {
  const lines = keeperLines[moment] ?? keeperLines.start;
  for (let i = 0; i < lines.length; i++) {
    const key = `${moment}:${i}`;
    if (!memory.has(key)) {
      memory.add(key);
      return lines[i];
    }
  }
  // Every line of this moment has been said: say the last one again.
  memory.add(`${moment}:${lines.length - 1}`);
  return lines[lines.length - 1];
}

/** A one-off line for a hotspot that is not the keeper himself. */
export function hotspotLine(moment) {
  return keeperLines[moment]?.[0] ?? keeperLines.start[0];
}
