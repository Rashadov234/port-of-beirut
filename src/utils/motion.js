/**
 * Whether the visitor asked their system for reduced motion.
 * Read once when the page loads. When true, items appear without entrance
 * animations and the camera jumps instead of gliding. (The stylesheet also
 * switches off every CSS animation and transition in that case.)
 */
export const PREFERS_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
