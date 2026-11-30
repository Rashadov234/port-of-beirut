import { useEntranceDelays } from '../../hooks/useEntranceDelays';
import { PREFERS_REDUCED_MOTION } from '../../utils/motion';
import { CAR_COLOURS } from '../../data/harbourLayout';

/**
 * The parts of the harbour whose quantity follows the chosen month:
 * ships on the horizon, boxes in the yard and cars in the car park.
 *
 * When the count goes up, only the new items play their entrance animation
 * (ships sail in, boxes drop, cars drive in), one after another.
 * When it goes down, the last items are removed.
 */
function AnimatedGroup({ id, count, entranceClass, staggerMs, renderItem }) {
  const delays = useEntranceDelays(count, staggerMs);

  return (
    <g id={id}>
      {Array.from({ length: count }, (_, index) => {
        const entrance = PREFERS_REDUCED_MOTION
          ? { className: '', style: undefined }
          : { className: entranceClass, style: { animationDelay: `${delays[index]}ms` } };
        return renderItem(index, entrance);
      })}
    </g>
  );
}

const joinClasses = (...names) => names.filter(Boolean).join(' ') || undefined;

/** Small ships in two rows of ten along the horizon. */
export function Fleet({ count }) {
  return (
    <AnimatedGroup
      id="fleet"
      count={count}
      entranceClass="sail"
      staggerMs={70}
      renderItem={(index, entrance) => {
        const row = index < 10 ? 0 : 1;
        const column = index % 10;
        return (
          <g key={index} className={joinClasses(entrance.className)} style={entrance.style}>
            <use
              href="#boat"
              x={16 + column * 46 + row * 22}
              y={198 + row * 24}
              width="38"
              height="17"
              className="bob"
              style={{ animationDelay: `${-index * 0.37}s` }}
            />
          </g>
        );
      }}
    />
  );
}

/** A yard stack: columns of 5 boxes, starting at `originX`. */
export function ContainerStack({ id, count, originX, colour }) {
  return (
    <AnimatedGroup
      id={id}
      count={count}
      entranceClass="drop"
      staggerMs={28}
      renderItem={(index, entrance) => (
        <rect
          key={index}
          x={originX + Math.floor(index / 5) * 27}
          y={458 - (index % 5) * 14}
          width="25"
          height="12"
          rx="1.5"
          fill={colour}
          className={joinClasses('bx', entrance.className)}
          style={entrance.style}
        />
      )}
    />
  );
}

/** Cars parked in rows of eight. */
export function CarPark({ count }) {
  return (
    <AnimatedGroup
      id="cars"
      count={count}
      entranceClass="drive"
      staggerMs={45}
      renderItem={(index, entrance) => (
        <use
          key={index}
          href="#car"
          x={1030 + (index % 8) * 20.5}
          y={478 + Math.floor(index / 8) * 16}
          width="19"
          height="10"
          className={joinClasses(entrance.className)}
          style={{ color: CAR_COLOURS[(index * 5) % CAR_COLOURS.length], ...entrance.style }}
        />
      )}
    />
  );
}
