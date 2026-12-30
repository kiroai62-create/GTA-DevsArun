// The six-color brand palette. Every world and UI color is one of these,
// or a mix of two of them (see util.mix), so the whole game stays cohesive.
export const C = {
  ink: '#0f1220', // deepest neutral: backgrounds, outlines
  slate: '#2a3048', // mid neutral: asphalt, panels
  mist: '#e8ecf6', // light neutral: text, markings
  amber: '#ffb547', // primary: player, brand, main CTA
  teal: '#3ad1c3', // secondary: jobs, GPS, positive feedback
  coral: '#ff4d6a', // accent: heat, police, danger
};

import { mix } from './util.js';

// Derived world tones (all mixes of the palette above).
export const W = {
  water: mix(C.ink, C.teal, 0.18),
  waterLight: mix(C.ink, C.teal, 0.32),
  quay: mix(C.slate, C.mist, 0.28),
  quayEdge: mix(C.slate, C.mist, 0.45),
  asphalt: mix(C.ink, C.slate, 0.78),
  asphaltDark: mix(C.ink, C.slate, 0.55),
  sidewalk: mix(C.slate, C.mist, 0.22),
  curb: mix(C.slate, C.mist, 0.38),
  lot: mix(C.ink, C.slate, 0.92),
  grass: mix(C.ink, C.teal, 0.3),
  grassLight: mix(C.ink, C.teal, 0.4),
  tree: mix(C.ink, C.teal, 0.42),
  treeLight: mix(C.ink, C.teal, 0.58),
  marking: 'rgba(232,236,246,0.42)',
  markingAmber: 'rgba(255,181,71,0.55)',
  shadow: 'rgba(15,18,32,0.5)',
  wallLit: mix(C.slate, C.mist, 0.18),
  wallDark: mix(C.ink, C.slate, 0.7),
  window: 'rgba(255,181,71,0.75)',
  windowCool: 'rgba(58,209,195,0.55)',
  container: [mix(C.coral, C.ink, 0.45), mix(C.teal, C.ink, 0.45), mix(C.amber, C.ink, 0.5), mix(C.slate, C.mist, 0.3)],
};

// Roof tones per district (still palette mixes).
export const ROOFS = {
  downtown: [mix(C.slate, C.mist, 0.2), mix(C.slate, C.mist, 0.3), mix(C.slate, C.teal, 0.25), mix(C.slate, C.ink, 0.25)],
  oldtown: [mix(C.coral, C.slate, 0.62), mix(C.amber, C.slate, 0.68), mix(C.coral, C.ink, 0.6), mix(C.slate, C.mist, 0.12)],
  hillside: [mix(C.amber, C.slate, 0.55), mix(C.coral, C.slate, 0.55), mix(C.teal, C.slate, 0.6), mix(C.mist, C.slate, 0.55)],
  docks: [mix(C.slate, C.mist, 0.35), mix(C.teal, C.slate, 0.7), mix(C.slate, C.ink, 0.1)],
  mixed: [mix(C.slate, C.mist, 0.25), mix(C.amber, C.slate, 0.72), mix(C.teal, C.slate, 0.72), mix(C.slate, C.ink, 0.2)],
};

// Car body colors for civilian traffic (muted so the player's amber car pops).
export const CAR_COLORS = [
  mix(C.mist, C.slate, 0.25),
  mix(C.slate, C.mist, 0.15),
  mix(C.teal, C.ink, 0.45),
  mix(C.coral, C.ink, 0.5),
  mix(C.amber, C.ink, 0.55),
  mix(C.mist, C.teal, 0.25),
  mix(C.slate, C.ink, 0.3),
];

// Skin tones: warm palette mixes only.
export const SKINS = [
  mix(C.amber, C.mist, 0.55),
  mix(C.amber, C.mist, 0.25),
  mix(C.amber, C.coral, 0.25),
  mix(C.amber, C.ink, 0.45),
  mix(C.coral, C.ink, 0.62),
];

export const PED_COLORS = [
  mix(C.teal, C.slate, 0.35),
  mix(C.coral, C.slate, 0.35),
  mix(C.amber, C.slate, 0.4),
  mix(C.mist, C.slate, 0.4),
  mix(C.slate, C.ink, 0.1),
];
