import {
  DECK_CONTAINER_COLOURS,
  GOODS_FLOAT_LIGHTEST,
  GOODS_FLOAT_RANGE,
  SHIP_MAX_SINK,
  SHIP_REST_POSITION,
} from '../../data/harbourLayout';

/** Containers stacked on deck: 10 columns, 1 to 3 high, in a fixed pattern. */
const DECK_CONTAINERS = [];
for (let column = 0; column < 10; column++) {
  const stackHeight = 1 + ((column * 7 + 3) % 3);
  for (let level = 0; level < stackHeight; level++) {
    DECK_CONTAINERS.push({
      x: 30 + column * 30,
      y: -13 * (level + 1) - 1,
      fill: DECK_CONTAINER_COLOURS[(column + level * 2) % DECK_CONTAINER_COLOURS.length],
    });
  }
}

/** How far the ship sinks (0 to SHIP_MAX_SINK) for a month's goods tonnage. */
function sinkDepth(goodsThousandTonnes) {
  const load = ((goodsThousandTonnes ?? GOODS_FLOAT_LIGHTEST) - GOODS_FLOAT_LIGHTEST) / GOODS_FLOAT_RANGE;
  return Math.max(0, Math.min(1, load)) * SHIP_MAX_SINK;
}

/** The big ship at the quay. It sits lower in the water the more goods the port handled. */
export default function CargoShip({ goods }) {
  const { x, y } = SHIP_REST_POSITION;
  // The CSS transition on #bigship animates this inline transform when the month changes.
  const style = { transform: `translate(${x}px,${y + sinkDepth(goods)}px)` };

  return (
    <g id="bigship" transform={`translate(${x} ${y})`} style={style}>
      <path d="M0 -4L430 0 412 72H38Z" fill="#1e3a5f" />
      <path d="M21 38H420L412 72H38Z" fill="#c62828" />
      <path d="M0 -4L430 0" stroke="#fff" strokeWidth="3" />

      {/* Plimsoll load line painted on the hull */}
      <g transform="translate(200 26)" stroke="#fff" strokeWidth="2" fill="none">
        <circle r="8" />
        <path d="M-13 0H13M17-10V10M17-10H27M17 0H25M17 10H27" />
      </g>

      <g id="deck">
        {DECK_CONTAINERS.map((box, i) => (
          <rect key={i} x={box.x} y={box.y} width="28" height="12" fill={box.fill} className="bx" />
        ))}
      </g>

      {/* Bridge and funnel */}
      <rect x="345" y="-62" width="58" height="62" fill="#f4f8fb" />
      <rect x="350" y="-54" width="48" height="7" fill="#0a7284" />
      <rect x="350" y="-38" width="48" height="5" fill="#c3d0dc" />
      <rect x="368" y="-86" width="20" height="24" fill="#0c9fc1" />
      <rect x="368" y="-86" width="20" height="5" fill="#1e3a5f" />
    </g>
  );
}
