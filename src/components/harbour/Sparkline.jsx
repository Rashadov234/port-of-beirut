import { useRef } from 'react';
import { MONTH_COUNT, YEARS, getValue, seriesMax } from '../../data/portData';
import { useElementSize } from '../../hooks/useElementSize';

const PADDING_X = 6;

/**
 * A small line chart of one metric over every month, with a marker on the
 * chosen month. Clicking anywhere on it jumps to the month under the pointer.
 * It is drawn in pixels, so it re-draws whenever its box is resized.
 */
export default function Sparkline({ metric, monthIndex, label, onSelectMonth }) {
  const containerRef = useRef(null);
  const { width, height } = useElementSize(containerRef);

  const handleClick = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const fraction = (event.clientX - box.left - PADDING_X) / (box.width - PADDING_X * 2);
    onSelectMonth(Math.round(fraction * (MONTH_COUNT - 1)));
  };

  return (
    <div className="fig" id="spk" role="img" aria-label={label} ref={containerRef} onClick={handleClick}>
      {width > 0 && <SparklineChart metric={metric} monthIndex={monthIndex} width={width} height={height} />}
    </div>
  );
}

function SparklineChart({ metric, monthIndex, width, height }) {
  const values = Array.from({ length: MONTH_COUNT }, (_, i) => getValue(metric, i));
  const max = seriesMax(metric);

  const xOf = (i) => PADDING_X + (i * (width - PADDING_X * 2)) / (MONTH_COUNT - 1);
  const yOf = (value) => height - 16 - (value / max) * (height - 26);

  // Build the line, lifting the pen over unpublished months.
  let path = '';
  let penDown = false;
  values.forEach((value, i) => {
    if (value == null) {
      penDown = false;
      return;
    }
    path += (penDown ? 'L' : 'M') + xOf(i).toFixed(1) + ' ' + yOf(value).toFixed(1);
    penDown = true;
  });

  const currentValue = values[monthIndex];
  const narrow = width < 300;

  return (
    <svg viewBox={`0 0 ${width} ${height}`}>
      {/* A grid line and label at each January */}
      {YEARS.map((year, i) => (
        <g key={year}>
          <line className="gl" x1={xOf(i * 12)} x2={xOf(i * 12)} y1="2" y2={height - 14} />
          <text className="tk" x={xOf(i * 12) + 3} y={height - 2}>
            {narrow ? "'" + String(year).slice(2) : year}
          </text>
        </g>
      ))}
      <path className="ln" d={path} />
      <line className="cur" x1={xOf(monthIndex)} x2={xOf(monthIndex)} y1="2" y2={height - 14} />
      {currentValue != null && <circle className="dot" cx={xOf(monthIndex)} cy={yOf(currentValue)} r="5" />}
    </svg>
  );
}
