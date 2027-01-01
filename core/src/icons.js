// Quayside Rush icon set.
// House style: 24px grid, 2px stroke, square caps with mitred joins, cut (chamfered)
// corners instead of rounded ones, echoing the shipping containers and cargo tags of
// the harbor. A second "duotone" layer (.d) fills key shapes at 25% of the current color.
// Every icon, badge and pin in the game is drawn from this file.

const D = (d) => `<path class="d" d="${d}"/>`;
const S = (d) => `<path d="${d}"/>`;

const P = {
  play: D('M7 4.5 19.5 12 7 19.5z') + S('M7 4.5 19.5 12 7 19.5z'),
  pause: D('M6 5h4v14H6zM14 5h4v14h-4z') + S('M6 5h4v14H6zM14 5h4v14h-4z'),
  // spanner with a hex jaw
  wrench: D('M15.5 3.5l4.9 2.8v3.4l-2.6 1.5-2.3-1.3-1.2 1.2-8.1 8.1-2.2-2.2 8.1-8.1 1.2-1.2-1.3-2.3z') + S('M15.5 3.5l4.9 2.8v3.4l-2.6 1.5-2.3-1.3-9.3 9.3-2.2-2.2 9.3-9.3-1.3-2.3z'),
  // gear built from a chamfered octagon
  gear: D('M9 3h6l1 2.6 2.6 1L21 9v6l-2.4 1.4-1 2.6L15 21H9l-1-2.6-2.6-1L3 15V9l2.4-1.4 1-2.6z') + S('M9 3h6l1 2.6 2.6 1L21 9v6l-2.4 1.4-1 2.6L15 21H9l-1-2.6-2.6-1L3 15V9l2.4-1.4 1-2.6z') + S('M10.5 9h3l1.5 1.5v3L13.5 15h-3L9 13.5v-3z'),
  // speech bubble with a question mark, chamfered
  help: D('M6 4h12l2 2v9l-2 2h-7l-4 3.5V17H6l-2-2V6z') + S('M6 4h12l2 2v9l-2 2h-7l-4 3.5V17H6l-2-2V6z') + S('M10 8.6c.4-1 1.1-1.4 2-1.4 1.2 0 2 .7 2 1.7 0 1.5-2 1.6-2 3.1M12 14v.01'),
  music: D('M9 6l10-2.5v3L9 9z') + S('M9 17.5V6l10-2.5v11.5M9 9l10-2.5') + D('M4 15.5h5v4H4zM14 13.5h5v4h-5z') + S('M4 15.5h5v4H4zM14 13.5h5v4h-5z'),
  speaker: D('M3.5 9h4L13 4.5v15L7.5 15h-4z') + S('M3.5 9h4L13 4.5v15L7.5 15h-4z') + S('M16 9.5l1.5 2.5-1.5 2.5M19 7l2.5 5-2.5 5'),
  touch: D('M8.5 11V4.5h3V11l5.5 1 1.5 1.5-1 6.5-1.5 1.5H11l-5-5.5 1.5-1.5 1 .9') + S('M8.5 13.4V4.5h3V11l5.5 1 1.5 1.5-1 6.5-1.5 1.5H11l-5-5.5 1.5-1.5z'),
  // siren beacon (heat)
  beacon: D('M7 11a5 5 0 0 1 10 0v5H7z') + S('M7 16v-5a5 5 0 0 1 10 0v5M4.5 16h15v3.5h-15zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4'),
  cash: D('M2.5 6.5h19v11h-19z') + S('M4.5 6.5h15l2 2v7l-2 2h-15l-2-2v-7z') + S('M10 9.5h4l1 1v3l-1 1h-4l-1-1v-3z'),
  // rank: stacked chevrons
  rank: D('M5 10l7-5 7 5v3l-7-5-7 5z') + S('M5 10l7-5 7 5v3l-7-5-7 5zM5 18l7-5 7 5'),
  clock: D('M8 3.5h8L20.5 8v8L16 20.5H8L3.5 16V8z') + S('M8 3.5h8L20.5 8v8L16 20.5H8L3.5 16V8z') + S('M12 7.5V12l3 2'),
  // cargo crate with stencil band
  box: D('M3.5 7.5h17v12h-17z') + S('M5.5 4.5h13l2 3v12h-17v-12z') + S('M3.5 7.5h17M10 11.5h4'),
  person: D('M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4z') + S('M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4zM4.5 20.5v-4l3-3h9l3 3v4'),
  bolt: D('M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z') + S('M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z'),
  // drop flag on a post with a notch
  flag: D('M6.5 4h12l-3 4.5 3 4.5h-12z') + S('M6.5 21.5V3M6.5 4h12l-3 4.5 3 4.5h-12'),
  car: D('M4.5 12l2-5.5h11l2 5.5z') + S('M3.5 17.5V12l2.5-6h12l2.5 6v5.5zM3.5 12h17') + S('M6.5 17.5v2.5h3v-2.5M14.5 17.5v2.5h3v-2.5M6.5 14.5h2M15.5 14.5h2'),
  video: D('M3 6h11l2 2v8l-2 2H3z') + S('M3 6h11l2 2v8l-2 2H3zM16 10.5l5-3v9l-5-3'),
  close: S('M6 6l12 12M18 6 6 18'),
  back: S('M14.5 5l-7 7 7 7'),
  next: S('M9.5 5l7 7-7 7'),
  check: S('M4.5 12.5l5 5L19.5 7'),
  // harbor home: a warehouse gable
  home: D('M4 11l8-6.5 8 6.5v9H4z') + S('M2.5 12 12 4.5l9.5 7.5M4.5 10.5V20h15v-9.5M10 20v-5h4v5'),
  shield: D('M12 3l7.5 2.5v6c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5v-6z') + S('M12 3l7.5 2.5v6c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5v-6z') + S('M9 12l2 2 4-4'),
  // tire with tread blocks
  tire: D('M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z') + S('M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z') + S('M10.5 9h3L15 10.5v3L13.5 15h-3L9 13.5v-3zM12 3v3M12 18v3M3 12h3M18 12h3'),
  // engine block with intake
  engine: D('M6 9h10l2 2h2.5v5H18l-2 2.5H6z') + S('M6 9h10l2 2h2.5v5H18l-2 2.5H6zM6 12H3.5v3H6M9 9V6.5h5V9M9.5 4.5h4'),
  // frost crystal: "cool head"
  snow: S('M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4l2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5M4 10.5l3.3.9-.9 3.3M20 13.5l-3.3-.9.9-3.3'),
  // flip phone (Juno's messages)
  phone: D('M7.5 2.5h9v19h-9z') + S('M9 2.5h6l1.5 1.5v16l-1.5 1.5H9L7.5 20V4zM7.5 6.5h9M7.5 16.5h9M11 19h2'),
  horn: D('M3.5 9.5h3.5l8-5v15l-8-5H3.5z') + S('M3.5 9.5h3.5l8-5v15l-8-5H3.5zM18 9l2 3-2 3'),
  brake: S('M6.5 6l5.5 5.5L17.5 6M6.5 12.5 12 18l5.5-5.5'),
  // drift: rear arcs of a sliding tyre
  drift: S('M4 17c2.5 0 4-3.5 7.5-3.5S16 17 20 15.5M4.5 10c2.5 0 3.5-3 6.5-3s4 2.7 7.5 2') + D('M18 4.5h3v3.5h-3z'),
  reset: S('M5 12a7 7 0 1 0 2.1-5L4.5 9.5M4.5 4.5v5h5'),
  key: D('M3 7h18v10H3z') + S('M5 7h14l2 2v6l-2 2H5l-2-2V9z') + S('M7 12h10'),
  // car radio: chamfered set with a tuning dial and a whip aerial
  radio: D('M4.5 9.5h15l1.5 1.5v7.5l-1.5 1.5h-15L3 18.5V11z') + S('M4.5 9.5h15l1.5 1.5v7.5l-1.5 1.5h-15L3 18.5V11zM7 9.5 17 3.5') + S('M13.5 13h4v3h-4zM6.5 13.5h4M6.5 16h4'),
  // map with a north chevron
  map: D('M3.5 5.5 9 3.5l6 2 5.5-2v15L15 20.5l-6-2-5.5 2z') + S('M3.5 5.5 9 3.5l6 2 5.5-2v15L15 20.5l-6-2-5.5 2zM9 3.5v15M15 5.5v15'),
  // free roam: a road fork
  roam: D('M10 21.5 11 13l-5-6.5h3.5L12 10l2.5-3.5H18L13 13l1 8.5z') + S('M10 21.5 11 13 6 6.5M14 21.5 13 13l5-6.5M12 10V2.5'),
  pin: D('M6 3h12l2 2v10l-8 6.5L4 15V5z') + S('M6 3h12l2 2v10l-8 6.5L4 15V5z'),
};

export function icon(name, cls = '') {
  const body = P[name] || '';
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" stroke-miterlimit="4" aria-hidden="true">${body}</svg>`;
}

/**
 * Cargo-tag badge: the game's signature shape (a shipping tag with a punched
 * eyelet and a cut corner). Used for job icons, result badges, Juno's avatar,
 * workshop items and the how-to cards.
 */
export function tag(name, cls = '') {
  return `<span class="tag ${cls}"><svg class="tag-bg" viewBox="0 0 48 48" aria-hidden="true">
    <path class="tag-shape" d="M10 3h30l5 5v32l-5 5H10L3 38V10z"/>
    <path class="tag-edge" d="M10 3h30l5 5v32l-5 5H10L3 38V10z" fill="none"/>
    <circle class="tag-hole" cx="10.5" cy="10.5" r="2.6"/>
  </svg>${name ? icon(name) : ''}</span>`;
}

/** Raw path data for canvas use (map pins). */
export const PIN_ICON_PATHS = {
  box: ['M5.5 4.5h13l2 3v12h-17v-12z', 'M3.5 7.5h17M10 11.5h4'],
  person: ['M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4z', 'M4.5 20.5v-4l3-3h9l3 3v4'],
  bolt: ['M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z'],
  flag: ['M6.5 21.5V3', 'M6.5 4h12l-3 4.5 3 4.5h-12'],
};
