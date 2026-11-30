import { useEffect, useState } from 'react';
import { PREFERS_REDUCED_MOTION } from '../utils/motion';

/**
 * Becomes true (and stays true) the first time the element is at least
 * `threshold` visible. Used to start the box-drop and seat animations only
 * when the visitor scrolls to them.
 *
 * With reduced motion, or in browsers without IntersectionObserver,
 * it is true from the start.
 */
export function useRevealOnScroll(ref, threshold = 0.25) {
  const [revealed, setRevealed] = useState(
    () => PREFERS_REDUCED_MOTION || !('IntersectionObserver' in window),
  );

  useEffect(() => {
    if (revealed || !ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, revealed, threshold]);

  return revealed;
}
