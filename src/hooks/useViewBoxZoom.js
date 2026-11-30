import { useEffect, useRef } from 'react';
import { FULL_VIEW_BOX, ZOOM_DURATION_MS } from '../data/harbourLayout';
import { PREFERS_REDUCED_MOTION } from '../utils/motion';

/** Cubic ease-in-out: slow start, fast middle, slow end. */
function easeInOutCubic(progress) {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

/**
 * Glides an <svg>'s viewBox to `targetViewBox` ([x, y, width, height]) — the
 * "camera" moving over the harbour. If a new target arrives mid-flight, the
 * glide restarts from wherever the camera is.
 *
 * The viewBox is written straight onto the element on every animation frame
 * instead of through React state, so the whole scene doesn't re-render 60
 * times a second.
 */
export function useViewBoxZoom(svgRef, targetViewBox) {
  const currentViewBox = useRef(FULL_VIEW_BOX.slice());
  const frameId = useRef(0);
  const targetKey = targetViewBox.join(' ');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const start = currentViewBox.current.slice();
    const target = targetKey.split(' ').map(Number);
    const startTime = performance.now();
    const duration = PREFERS_REDUCED_MOTION ? 0 : ZOOM_DURATION_MS;

    const step = (now) => {
      const progress = duration ? Math.min(1, (now - startTime) / duration) : 1;
      const eased = easeInOutCubic(progress);
      currentViewBox.current = start.map((from, i) => from + (target[i] - from) * eased);
      svg.setAttribute('viewBox', currentViewBox.current.map((n) => n.toFixed(1)).join(' '));
      if (progress < 1) frameId.current = requestAnimationFrame(step);
    };

    cancelAnimationFrame(frameId.current);
    frameId.current = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId.current);
  }, [svgRef, targetKey]);
}
