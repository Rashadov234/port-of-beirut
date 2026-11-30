import { METRICS } from '../../data/portData';
import { HOTSPOTS } from '../../data/harbourLayout';
import { METRIC_NAMES } from '../../i18n/translations';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * The round pulsing markers in the harbour. Clicking one (or pressing Enter /
 * Space on it) opens that metric. They hide while zoomed in (CSS: #sc.z .hot).
 */
export default function Hotspots({ onSelect }) {
  const { pick } = useLanguage();

  const handleKeyDown = (event, metric) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(metric);
    }
  };

  return (
    <g id="hots">
      {METRICS.map((metric) => {
        const [x, y] = HOTSPOTS[metric].position;
        return (
          <g
            key={metric}
            className="hot"
            transform={`translate(${x} ${y})`}
            tabIndex={0}
            role="button"
            data-k={metric}
            aria-label={pick(METRIC_NAMES[metric])}
            onClick={() => onSelect(metric)}
            onKeyDown={(event) => handleKeyDown(event, metric)}
          >
            <circle r="19" className="rg" />
            <circle r="19" className="bg" />
            <text>{HOTSPOTS[metric].icon}</text>
          </g>
        );
      })}
    </g>
  );
}
