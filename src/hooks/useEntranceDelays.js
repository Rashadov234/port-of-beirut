import { useRef } from 'react';

/**
 * For a list of `count` drawn items (ships, boxes, cars) that grows and shrinks
 * as the month changes, returns the animation delay (ms) of each item.
 *
 * - Items already on screen keep the delay they were given when they appeared,
 *   so their entrance animation is not replayed.
 * - Items added in this render get staggered delays starting at 0:
 *   0, staggerMs, 2 × staggerMs, ... so they arrive one after another.
 * - Items removed are forgotten; if they come back they count as new.
 *
 * Calling it twice with the same count returns the same delays, so it is safe
 * under React StrictMode's double render.
 */
export function useEntranceDelays(count, staggerMs) {
  const delaysRef = useRef([]);
  const delays = delaysRef.current;

  if (delays.length > count) delays.length = count;

  const firstNewItem = delays.length;
  for (let index = firstNewItem; index < count; index++) {
    delays.push((index - firstNewItem) * staggerMs);
  }

  return delays;
}
