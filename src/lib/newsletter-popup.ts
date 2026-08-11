export const DIALOG_FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function focusTrapTargetIndex(
  itemCount: number,
  activeIndex: number,
  backwards: boolean,
): number | null {
  if (itemCount < 1) return null;
  if (activeIndex < 0) return backwards ? itemCount - 1 : 0;
  if (backwards && activeIndex === 0) return itemCount - 1;
  if (!backwards && activeIndex === itemCount - 1) return 0;
  return null;
}
