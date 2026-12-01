/**
 * Joins the class names that are set and skips the rest (false, null, '').
 *
 *   classNames('seat', isLit && 'lit')  → "seat lit" or "seat"
 *
 * Returns undefined when nothing is left, so React leaves out the class attribute.
 */
export function classNames(...names) {
  return names.filter(Boolean).join(' ') || undefined;
}
