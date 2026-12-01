/**
 * The city skyline behind the port (the same for every port): a row of buildings with lit windows.
 * It is generated from a fixed seed, so it looks the same on every visit.
 */

/** Small deterministic pseudo-random generator (returns numbers in [0, 1)). */
function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

const SKYLINE_START_X = 556;
const SKYLINE_END_X = 1196;
const GROUND_Y = 330;
/** Lowest row of windows stops this far above the ground. */
const WINDOW_BOTTOM_MARGIN = 8;
const WINDOW_CHANCE = 0.38;

/** Returns the rectangles to draw, in drawing order (each building followed by its windows). */
function generateSkyline() {
  const random = seededRandom(11);
  const rects = [];

  for (let x = SKYLINE_START_X; x < SKYLINE_END_X; ) {
    const width = Math.floor(24 + random() * 38);
    const height = Math.floor(26 + random() * 72);
    rects.push({ x, y: GROUND_Y - height, width: width - 4, height, fill: 'var(--bld)' });

    for (let windowY = GROUND_Y - height + 6; windowY < GROUND_Y - WINDOW_BOTTOM_MARGIN;windowY += 10) {
      for (let windowX = x + 4; windowX < x + width - 9; windowX += 8) {
        if (random() < WINDOW_CHANCE) {
          rects.push({ x: windowX, y: windowY, width: 3, height: 4, fill: 'var(--win)' });
        }
      }
    }
    x += width;
  }

  return rects;
}

const SKYLINE = generateSkyline();

export default function City() {
  return (
    <g>
      {SKYLINE.map((rect, i) => (
        <rect key={i} {...rect} />
      ))}
    </g>
  );
}
