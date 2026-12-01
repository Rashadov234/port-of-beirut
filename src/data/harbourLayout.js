/**
 * Where things sit in the harbour drawing (SVG units, viewBox 0 0 1200 600),
 * its colours and its timings. The same for every port.
 *
 * How many real-world units each drawn item stands for depends on the port's
 * figures, so those scales live in the port JSON (settings.scales).
 */

export const FULL_VIEW_BOX = [0, 0, 1200, 600];

/**
 * One hotspot per metric.
 * - position:    centre of the round marker the visitor taps.
 * - zoomViewBox: [x, y, width, height] the camera zooms to when the metric is opened.
 */
export const HOTSPOTS = {
  vessels: { icon: '🚢', position: [516, 222], zoomViewBox: [0, 140, 600, 300] },
  goods: { icon: '⚖️', position: [118, 318], zoomViewBox: [60, 230, 540, 270] },
  teuTotal: { icon: '📦', position: [640, 92], zoomViewBox: [360, 80, 540, 270] },
  teuLocal: { icon: '🏗️', position: [803, 380], zoomViewBox: [660, 320, 340, 170] },
  teuTranship: { icon: '🔁', position: [954, 380], zoomViewBox: [790, 320, 340, 170] },
  passengers: { icon: '🧳', position: [1160, 352], zoomViewBox: [930, 320, 270, 135] },
  cars: { icon: '🚗', position: [1160, 548], zoomViewBox: [930, 410, 270, 135] },
};

/**
 * The big cargo ship sinks with the month's goods tonnage, by up to this many units:
 * from settings.scales.goodsLightest (floats highest) to goodsHeaviest (sits lowest).
 */
export const SHIP_MAX_SINK = 24;
export const SHIP_REST_POSITION = { x: 110, y: 345 };

/** Colours used inside the drawing. */
export const LOCAL_BOX_COLOUR = '#0c9fc1';
export const TRANSHIP_BOX_COLOUR = '#e0901a';
export const CAR_COLOURS = ['#c62828', '#f4f8fb', '#14243a', '#0c9fc1', '#7d8ba0', '#e0901a'];
export const DECK_CONTAINER_COLOURS = ['#0c9fc1', '#e0901a', '#1b8a4e', '#c62828', '#7d8ba0', '#0a7284'];

/** Animation timings. */
export const PLAY_STEP_MS = 1150;
export const ZOOM_DURATION_MS = 800;
