import { useRef } from 'react';
import { HAS_CONTAINERS, HAS_CONTAINER_SPLIT, SCALES, getValue, hasMetric } from '../../data/portData';
import { FULL_VIEW_BOX, HOTSPOTS, LOCAL_BOX_COLOUR, TRANSHIP_BOX_COLOUR } from '../../data/harbourLayout';
import { useLanguage } from '../../i18n/LanguageContext';
import { useViewBoxZoom } from '../../hooks/useViewBoxZoom';
import SceneDefs from './SceneDefs';
import City from './City';
import CargoShip from './CargoShip';
import QuayCranes from './QuayCranes';
import PassengerTerminal from './PassengerTerminal';
import Hotspots from './Hotspots';
import { CarPark, ContainerStack, Fleet } from './MonthlyItems';

const WAVE_PATH = 'q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0';

/** Number of drawn items for a figure (e.g. ships for vessel calls); 0 when unpublished. */
const itemCount = (value, perItem) => (value == null ? 0 : Math.round(value / perItem));

/**
 * The illustrated harbour for one month. Elements are drawn back to front,
 * so the order of the blocks below matters.
 *
 * Parts tied to a metric the port does not publish are left out
 * (small ships, yard stacks, car park, terminal lights).
 *
 * - focusedMetric: the opened metric (camera zooms to it), or null for the whole harbour.
 * - onSelectMetric: called when a hotspot is clicked.
 */
export default function HarbourScene({ monthIndex, focusedMetric, onSelectMetric }) {
  const { t } = useLanguage();
  const svgRef = useRef(null);

  useViewBoxZoom(svgRef, focusedMetric ? HOTSPOTS[focusedMetric].zoomViewBox : FULL_VIEW_BOX);

  // Yard: local + transshipment stacks when split, otherwise one stack of all containers.
  const localTeu = getValue(HAS_CONTAINER_SPLIT ? 'teuLocal' : 'teuTotal', monthIndex);
  const transhipTeu = HAS_CONTAINER_SPLIT ? getValue('teuTranship', monthIndex) : null;

  return (
    <svg
      ref={svgRef}
      id="sc"
      // Only the starting value; useViewBoxZoom animates the viewBox afterwards.
      viewBox={FULL_VIEW_BOX.join(' ')}
      role="img"
      aria-labelledby="scd"
      className={focusedMetric ? 'z' : undefined}
      // Lets the CSS fade the other yard stack when one container type is opened.
      data-f={focusedMetric ?? ''}
    >
      <desc id="scd">{t.sceneDescription}</desc>
      <SceneDefs />

      {/* Sky, sun and open sea */}
      <rect width="1200" height="600" fill="url(#gSky)" />
      <circle cx="300" cy="86" r="34" fill="var(--sun)" />
      <rect y="190" width="1200" height="410" fill="url(#gSea)" />
      <g opacity=".25" stroke="#fff" strokeWidth="2" fill="none">
        <path className="wave" d={`M0 275${WAVE_PATH}`} />
        <path className="wave" style={{ animationDuration: '9s' }} d={`M0 470${WAVE_PATH}`} />
      </g>

      {/* Vessels on the horizon */}
      {hasMetric('vessels') && <Fleet count={itemCount(getValue('vessels', monthIndex), SCALES.vesselsPerShip)} />}

      {/* Breakwater with its lighthouse */}
      <rect x="0" y="254" width="480" height="8" rx="4" fill="var(--quay)" />
      <rect x="0" y="260" width="480" height="4" fill="var(--quay2)" />
      <rect x="14" y="222" width="12" height="34" fill="#fff" />
      <rect x="14" y="222" width="12" height="7" fill="#c62828" />
      <rect x="12" y="216" width="16" height="6" fill="#1e3a5f" />

      {/* Mountains, land and the city */}
      <path d="M520 262C580 170 640 196 700 150S800 128 860 160 960 96 1040 128 1140 110 1200 120V262Z" fill="var(--mtn)" />
      <path d="M540 330L556 262H1200V330Z" fill="var(--land)" />
      <City />

      {/* The quay */}
      <rect x="532" y="330" width="668" height="270" fill="var(--quay)" />
      <rect x="532" y="330" width="9" height="270" fill="var(--quay2)" />
      <path d="M560 560H1200M560 470H700" stroke="var(--quay2)" strokeWidth="2" strokeDasharray="14 10" />
      <rect x="720" y="472" width="166" height="5" rx="2" fill="var(--quay2)" />
      <rect x="898" y="472" width="112" height="5" rx="2" fill="var(--quay2)" />

      {/* Cargo ship, then the water in front of it so the hull can sink */}
      <CargoShip goods={getValue('goods', monthIndex)} />
      <path d="M0 400H532V600H0Z" fill="url(#gSea)" />
      <path d="M96 400H532" stroke="#fff" strokeWidth="3" opacity=".55" />

      <QuayCranes />

      {/* Container yard */}
      {HAS_CONTAINERS && (
        <>
          <ContainerStack id="yl" count={itemCount(localTeu, SCALES.teuPerYardBox)} originX={722} colour={LOCAL_BOX_COLOUR} />
          {HAS_CONTAINER_SPLIT && (
            <ContainerStack id="yt" count={itemCount(transhipTeu, SCALES.teuPerYardBox)} originX={900} colour={TRANSHIP_BOX_COLOUR} />
          )}
          <text className="lb" x="865" y="440" visibility={localTeu == null ? 'visible' : 'hidden'}>
            {t.containerReportPending}
          </text>
          <text className="lb" x="803" y="494">
            {HAS_CONTAINER_SPLIT ? t.labelLocal : t.labelContainers}
          </text>
          {HAS_CONTAINER_SPLIT && (
            <text className="lb" x="954" y="494">
              {t.labelTranship}
            </text>
          )}
        </>
      )}

      <PassengerTerminal
        showsPassengers={hasMetric('passengers')}
        hasPassengers={getValue('passengers', monthIndex) > 0}
      />

      {hasMetric('cars') && (
        <>
          <CarPark count={itemCount(getValue('cars', monthIndex), SCALES.carsPerCar)} />
          <text className="lb" x="1110" y="530">
            {t.labelCarPark}
          </text>
        </>
      )}

      <Hotspots onSelect={onSelectMetric} />
    </svg>
  );
}
