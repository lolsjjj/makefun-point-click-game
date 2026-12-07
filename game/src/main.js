// main.js — the wiring of the game: clicks become story.
// It builds the painted scene, keeps the keeper's memory, the satchel
// and the puzzle together, and answers every click at once.

import { buildSceneSVG } from './art.js';
import { keeperLineFor, hotspotLine } from './dialogue.js';
import { freshInventory, addItem, selectItem, selectedItem, renderInventory } from './inventory.js';
import { freshPuzzle, useItemOnHotspot, lookAtHotspot } from './puzzle.js';
import { requestedShot, applyShot } from './shots.js';

const stage = document.getElementById('stage');
const lineBox = document.getElementById('line');
const statusBox = document.getElementById('status');
const winPanel = document.getElementById('win');
const againButton = document.getElementById('again');

const puzzle = freshPuzzle();
const inventory = freshInventory();
const spokenMemory = new Set();

/** Show a line of dialogue, and announce it to screen readers. */
function say(text) {
  lineBox.textContent = text;
  statusBox.textContent = text;
}

/** Draw the scene and the satchel again for the current game state. */
function render() {
  stage.innerHTML = buildSceneSVG(puzzle);
  renderInventory(inventory, (itemId) => {
    selectItem(inventory, itemId);
    render();
  });
  winPanel.hidden = !puzzle.won;
}

/** What happens when the player clicks a hotspot in the scene. */
function onHotspot(hotspotId) {
  const held = selectedItem(inventory);
  if (held !== null) {
    const result = useItemOnHotspot(puzzle, held, hotspotId);
    if (result.found) addItem(inventory, result.found);
    if (result.changed) selectItem(inventory, held); // the used object is put away
    say(keeperLineFor(result.moment, spokenMemory));
    render();
    return;
  }
  const moment = lookAtHotspot(puzzle, hotspotId);
  say(moment === 'start' || moment === 'drawerOpen' || moment === 'lensFitted' || moment === 'lampLit'
    ? keeperLineFor(moment, spokenMemory)
    : hotspotLine(moment));
  render();
}

// Clicks and keyboard: every hotspot answers to a click, Enter and Space.
stage.addEventListener('click', (event) => {
  const hotspot = event.target.closest('[data-hotspot]');
  if (hotspot) onHotspot(hotspot.dataset.hotspot);
});
stage.addEventListener('keydown', (event) => {
  const hotspot = event.target.closest('[data-hotspot]');
  if (hotspot && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    onHotspot(hotspot.dataset.hotspot);
  }
});

// Number keys pick an object from the satchel; Esc puts it away.
document.addEventListener('keydown', (event) => {
  if (event.key >= '1' && event.key <= '3') {
    const itemId = inventory.carried[Number(event.key) - 1];
    if (itemId) {
      selectItem(inventory, itemId);
      render();
    }
  } else if (event.key === 'Escape' && inventory.selected !== null) {
    inventory.selected = null;
    render();
  }
});

againButton.addEventListener('click', () => {
  Object.assign(puzzle, freshPuzzle());
  Object.assign(inventory, freshInventory());
  spokenMemory.clear();
  say(keeperLineFor('start', spokenMemory));
  render();
});

// Open on the moment the address asks for — the opening by default.
const openingMoment = applyShot(puzzle, inventory, requestedShot());
say(keeperLineFor(openingMoment, spokenMemory));
render();
