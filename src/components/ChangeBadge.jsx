import { formatPercent } from '../utils/format';

/** Green "+x.x%" or red "−x.x%" next to a figure. Renders nothing when there is no change to show. */
export default function ChangeBadge({ percent }) {
  if (percent == null) return null;
  return <em className={`chg ${percent >= 0 ? 'up' : 'dn'}`}>{formatPercent(percent)}</em>;
}
