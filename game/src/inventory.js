// inventory.js — the satchel: what the player carries, which object is
// picked up in hand, and the strip at the bottom of the screen.

import { itemIcon } from './art.js';

/** The objects in the game, in the order they join the satchel. */
export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', blurb: 'Old, warm, and heavy — the desk drawer’s key.' },
  oil: { id: 'oil', name: 'Oil Can', blurb: 'Lamp oil, sloshing half full.' },
  lens: { id: 'lens', name: 'Spare Lens', blurb: 'A perfect glass lens, wrapped in cloth.' },
};

/** A fresh satchel: the keeper starts with the key and the oil. */
export function freshInventory() {
  return { carried: ['key', 'oil'], selected: null };
}

/** Add an object to the satchel (once — the lens joins this way). */
export function addItem(inventory, itemId) {
  if (!inventory.carried.includes(itemId)) inventory.carried.push(itemId);
}

/** Pick an object up into the player's hand, or put it away. */
export function selectItem(inventory, itemId) {
  inventory.selected = inventory.selected === itemId ? null : itemId;
}

/** The object currently held, or null when the player's hands are empty. */
export function selectedItem(inventory) {
  return inventory.selected;
}

/** Draw the inventory strip. `onPick` runs when the player clicks a slot. */
export function renderInventory(inventory, onPick) {
  const slots = document.getElementById('slots');
  slots.replaceChildren();
  const shown = [...inventory.carried];
  while (shown.length < 3) shown.push(null);
  shown.forEach((itemId, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'slot';
    if (itemId === null) {
      button.innerHTML = '<span class="empty">Empty pocket</span>';
      button.disabled = true;
      button.setAttribute('aria-label', `Empty pocket ${index + 1}`);
    } else {
      const item = ITEMS[itemId];
      button.innerHTML = `${itemIcon(itemId)}<span>${item.name}</span>`;
      button.title = item.blurb;
      button.setAttribute('aria-label', `${item.name}. ${item.blurb}`);
      if (inventory.selected === itemId) button.classList.add('selected');
      button.addEventListener('click', () => onPick(itemId));
    }
    slots.appendChild(button);
  });
}
