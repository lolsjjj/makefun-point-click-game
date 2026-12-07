// art.js — every picture in the game, drawn here as inline SVG.
// The cottage, the keeper, the lamp, the drawer and the storm window are
// all shapes in this file: no image files, no network, nothing borrowed.
// buildSceneSVG(state) returns the whole scene for the current game state.

/** The full painted scene. `state` carries drawerOpen, lensFitted, lampLit and won. */
export function buildSceneSVG(state) {
  return `
  <defs>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a3b28"/><stop offset="1" stop-color="#33271a"/>
    </linearGradient>
    <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d2f4d"/><stop offset="1" stop-color="#0b1526"/>
    </linearGradient>
    <radialGradient id="fireGlow" cx="0.5" cy="0.8" r="0.7">
      <stop offset="0" stop-color="#ffca66" stop-opacity="0.85"/>
      <stop offset="0.6" stop-color="#e07b2e" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#e07b2e" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity="0.95"/>
      <stop offset="0.55" stop-color="#ffbe4d" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#ffbe4d" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Cottage walls and floor -->
  <rect x="0" y="0" width="1280" height="470" fill="url(#wallGrad)"/>
  ${[70, 140, 210, 280, 350, 420].map((y) => `<line x1="0" y1="${y}" x2="1280" y2="${y}" stroke="#241a10" stroke-width="3" opacity="0.55"/>`).join('')}
  <rect x="0" y="470" width="1280" height="90" fill="#2e2114"/>
  ${[492, 514, 536].map((y) => `<line x1="0" y1="${y}" x2="1280" y2="${y}" stroke="#1d130a" stroke-width="3" opacity="0.6"/>`).join('')}
  <ellipse cx="640" cy="512" rx="330" ry="26" fill="#6e2f26"/>
  <ellipse cx="640" cy="512" rx="300" ry="19" fill="#8a3d2f"/>
  <ellipse cx="640" cy="512" rx="250" ry="12" fill="#a04a38"/>

  <!-- Round storm window, top right -->
  ${stormWindow(state)}

  <!-- Portrait of the keeper's father, on the wall -->
  <g>
    <ellipse cx="330" cy="140" rx="62" ry="78" fill="#c9a24d" stroke="#7a5c1e" stroke-width="5"/>
    <ellipse cx="330" cy="140" rx="50" ry="66" fill="#22334f"/>
    <circle cx="330" cy="122" r="20" fill="#e8b98a"/>
    <path d="M312 122 q18 26 36 0 l-2 14 q-16 12 -32 0 z" fill="#e8e8e8"/>
    <path d="M310 108 q20 -14 40 0 l-2 -10 q-18 -10 -36 0 z" fill="#1d2a44"/>
    <path d="M306 168 q24 -14 48 0 l6 22 h-60 z" fill="#2c3e5e"/>
  </g>

  <!-- Stone fireplace, left, with a low fire -->
  <g>
    <rect x="48" y="180" width="200" height="290" rx="8" fill="#5d5648" stroke="#3a332a" stroke-width="4"/>
    <path d="M88 470 v-110 a60 60 0 0 1 120 0 v110 z" fill="#241a10"/>
    <ellipse cx="148" cy="470" rx="110" ry="26" fill="url(#fireGlow)"/>
    <g class="flame">
      <path d="M148 452 c-16 -6 -20 -26 -8 -38 c4 8 8 10 10 18 c6 -10 18 -12 16 -26 c12 10 14 26 6 38 c-6 6 -18 10 -24 8 z" fill="#ff9d2e"/>
      <path d="M148 452 c-8 -4 -10 -14 -4 -20 c6 6 12 4 12 12 c0 6 -4 8 -8 8 z" fill="#ffe9a8"/>
    </g>
    <rect x="36" y="168" width="224" height="20" rx="4" fill="#3a2c1c"/>
    <rect x="70" y="128" width="14" height="40" rx="4" fill="#e8dcc0"/>
    <ellipse cx="77" cy="124" rx="8" ry="12" fill="#ffca66" class="flame"/>
  </g>

  <!-- The keeper Elias, standing by the fire, watching the lamp -->
  ${keeperFigure()}

  <!-- The old desk with its locked drawer -->
  ${deskWithDrawer(state)}

  <!-- The table with the oil lamp -->
  ${tableWithLamp(state)}

  <!-- Hotspots: the things the player can click. They sit on top of the art. -->
  ${hotspot('drawer', 500, 330, 210, 130, 'Desk drawer')}
  ${hotspot('lamp', 800, 250, 170, 210, 'Oil lamp')}
  ${hotspot('window', 1010, 60, 220, 220, 'Storm window')}
  ${hotspot('keeper', 300, 130, 130, 340, 'Keeper Elias')}
  ${hotspot('portrait', 268, 60, 124, 160, 'Old portrait')}
  `;
}

/** One clickable hotspot: a pulsing gold halo and a label chip. */
function hotspot(id, x, y, w, h, label) {
  const cx = x + w / 2;
  return `
  <g class="hotspot" data-hotspot="${id}" tabindex="0" role="button" aria-label="${label}">
    <rect class="halo" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>
    <rect class="tag-bg" x="${cx - 62}" y="${y + 8}" width="124" height="26" rx="13"/>
    <text class="tag" x="${cx}" y="${y + 26}" text-anchor="middle">${label}</text>
  </g>`;
}

/** The round window: storm sea, a ship in trouble, rain, and — once the
    lamp is lit — the beam sweeping out to sea. */
function stormWindow(state) {
  const beam = state.lampLit
    ? `<polygon points="1120,200 1280,120 1280,300" fill="#ffe9a8" opacity="0.35"/>
       <polygon points="1120,200 1000,150 1000,260" fill="#ffe9a8" opacity="0.22"/>`
    : '';
  return `
  <g>
    <circle cx="1120" cy="200" r="118" fill="#0e1626" stroke="#c9a24d" stroke-width="10"/>
    <circle cx="1120" cy="200" r="104" fill="url(#seaGrad)"/>
    <circle cx="1075" cy="130" r="26" fill="#e8e2c8" opacity="0.9"/>
    <circle cx="1068" cy="124" r="6" fill="#c9bfa0" opacity="0.7"/>
    <path d="M1030 250 q30 -18 60 0 t60 0 t60 0" stroke="#3d5a80" stroke-width="5" fill="none"/>
    <path d="M1040 285 q30 -16 60 0 t60 0" stroke="#2c4468" stroke-width="5" fill="none"/>
    <g fill="#0a0f1c">
      <path d="M1085 235 l14 -42 l6 42 z"/>
      <path d="M1099 193 l26 42 h-26 z"/>
      <rect x="1078" y="235" width="52" height="12" rx="4"/>
    </g>
    <g class="rain" stroke="#9fb4d8" stroke-width="2" opacity="0.55">
      <line x1="1050" y1="120" x2="1044" y2="146"/>
      <line x1="1100" y1="100" x2="1094" y2="126"/>
      <line x1="1150" y1="130" x2="1144" y2="156"/>
      <line x1="1190" y1="170" x2="1184" y2="196"/>
      <line x1="1070" y1="180" x2="1064" y2="206"/>
    </g>
    ${beam}
    <circle cx="1120" cy="200" r="104" fill="none" stroke="#0e1626" stroke-width="4"/>
  </g>`;
}

/** Elias: tall navy coat, white beard, keeper's cap — readable by silhouette. */
function keeperFigure() {
  return `
  <g>
    <ellipse cx="365" cy="468" rx="52" ry="10" fill="#000" opacity="0.35"/>
    <path d="M330 470 L338 300 q27 -16 54 0 L400 470 z" fill="#2c3e5e"/>
    <path d="M338 300 L330 380 l16 6 8 -70 z" fill="#24344f"/>
    <path d="M392 300 L400 380 l-16 6 -8 -70 z" fill="#24344f"/>
    <circle cx="365" cy="262" r="30" fill="#e8b98a"/>
    <path d="M340 268 q25 34 50 0 l-4 26 q-21 18 -42 0 z" fill="#e8e8e8"/>
    <circle cx="355" cy="258" r="3.5" fill="#1d2a44"/>
    <circle cx="375" cy="258" r="3.5" fill="#1d2a44"/>
    <path d="M352 276 q13 8 26 0" stroke="#8a5a30" stroke-width="3" fill="none"/>
    <path d="M333 246 q32 -26 64 0 l-4 -12 q-28 -18 -56 0 z" fill="#1d2a44"/>
    <rect x="328" y="238" width="74" height="10" rx="5" fill="#16223a"/>
    <path d="M392 330 q34 10 44 -18" stroke="#2c3e5e" stroke-width="16" fill="none" stroke-linecap="round"/>
    <circle cx="440" cy="310" r="9" fill="#e8b98a"/>
  </g>`;
}

/** The desk: three drawers, the middle one locked — until the brass key opens it. */
function deskWithDrawer(state) {
  const open = state.drawerOpen;
  const drawerFront = open
    ? `<rect x="520" y="392" width="170" height="64" rx="6" fill="#5a3d22" stroke="#2e1f10" stroke-width="3"/>
       <rect x="520" y="392" width="170" height="64" rx="6" fill="#000" opacity="0.25"/>
       <circle cx="605" cy="424" r="16" fill="#ffe9a8" opacity="0.9"/>
       <circle cx="605" cy="424" r="9" fill="#fff6d8"/>`
    : `<rect x="520" y="392" width="170" height="64" rx="6" fill="#6b4a28" stroke="#2e1f10" stroke-width="3"/>
       <circle cx="560" cy="424" r="7" fill="#c9a24d"/><circle cx="650" cy="424" r="7" fill="#c9a24d"/>
       <circle cx="605" cy="420" r="7" fill="#241a08"/>
       <rect x="602" y="420" width="6" height="12" rx="2" fill="#241a08"/>`;
  const lens = open && !state.lensFitted
    ? `<g><circle cx="605" cy="424" r="16" fill="#ffe9a8" opacity="0.9"/><circle cx="605" cy="424" r="9" fill="#fff6d8"/></g>`
    : '';
  return `
  <g>
    <rect x="490" y="330" width="230" height="22" rx="6" fill="#7a5a34"/>
    <rect x="500" y="352" width="210" height="118" rx="4" fill="#6b4a28" stroke="#2e1f10" stroke-width="3"/>
    <rect x="520" y="362" width="170" height="22" rx="4" fill="#7d5630"/>
    ${drawerFront}
    ${lens}
    <rect x="510" y="470" width="12" height="34" fill="#3a2c1c"/>
    <rect x="688" y="470" width="12" height="34" fill="#3a2c1c"/>
    <rect x="520" y="306" width="70" height="26" rx="3" fill="#8a2f26"/>
    <rect x="528" y="312" width="54" height="14" rx="2" fill="#e8dcc0"/>
    <circle cx="700" cy="318" r="12" fill="#2c3e5e"/>
  </g>`;
}

/** The table with the oil lamp: dark until oiled, blazing once lit. */
function tableWithLamp(state) {
  const lit = state.lampLit;
  const flame = lit
    ? `<ellipse cx="885" cy="330" rx="90" ry="80" fill="url(#lampGlow)"/>
       <g class="flame"><path d="M885 330 c-14 -6 -17 -24 -7 -34 c4 7 7 9 9 16 c5 -9 16 -11 14 -23 c11 9 12 23 5 33 c-5 6 -15 9 -21 8 z" fill="#ff9d2e"/>
       <path d="M885 330 c-7 -3 -9 -12 -4 -18 c5 5 11 4 11 11 c0 5 -3 7 -7 7 z" fill="#ffe9a8"/></g>`
    : '';
  const lensRing = state.lensFitted
    ? `<ellipse cx="885" cy="318" rx="30" ry="22" fill="#cfe4ff" opacity="0.55" stroke="#8fb4d8" stroke-width="3"/>`
    : '';
  return `
  <g>
    <rect x="770" y="380" width="230" height="18" rx="6" fill="#7a5a34"/>
    <rect x="790" y="398" width="14" height="72" fill="#3a2c1c"/>
    <rect x="966" y="398" width="14" height="72" fill="#3a2c1c"/>
    ${flame}
    <path d="M868 380 h34 l-4 -12 h-26 z" fill="#8a6a2e"/>
    <ellipse cx="885" cy="368" rx="26" ry="14" fill="#b08a3e" stroke="#6b4a1e" stroke-width="2"/>
    <rect x="876" y="330" width="18" height="30" rx="6" fill="#cfe4ff" opacity="0.35" stroke="#8fb4d8" stroke-width="2"/>
    ${lensRing}
    <path d="M885 318 q10 -8 22 -2" stroke="#8a6a2e" stroke-width="4" fill="none"/>
  </g>`;
}

/* --- Inventory icons: small inline SVGs for the satchel strip. --- */

export function itemIcon(name) {
  if (name === 'key') {
    return `<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <circle cx="11" cy="17" r="7" fill="none" stroke="#ffd678" stroke-width="3.5"/>
      <line x1="18" y1="17" x2="30" y2="17" stroke="#ffd678" stroke-width="3.5"/>
      <line x1="25" y1="17" x2="25" y2="23" stroke="#ffd678" stroke-width="3.5"/>
      <line x1="29" y1="17" x2="29" y2="22" stroke="#ffd678" stroke-width="3.5"/></svg>`;
  }
  if (name === 'oil') {
    return `<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <path d="M8 14 h14 v14 a3 3 0 0 1 -3 3 h-8 a3 3 0 0 1 -3 -3 z" fill="#c9a24d" stroke="#7a5c1e" stroke-width="2"/>
      <path d="M22 16 l8 -6 v10 l-8 -2 z" fill="#c9a24d" stroke="#7a5c1e" stroke-width="2"/>
      <rect x="12" y="9" width="7" height="5" rx="2" fill="#8a6a2e"/></svg>`;
  }
  if (name === 'lens') {
    return `<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <circle cx="17" cy="17" r="12" fill="#cfe4ff" opacity="0.5" stroke="#8fb4d8" stroke-width="3"/>
      <circle cx="13" cy="13" r="4" fill="#fff" opacity="0.8"/></svg>`;
  }
  return '';
}
