import { useEffect, useRef, type RefObject } from 'react';

/**
 * Shared dialog keyboard behaviour: focus the dialog when it opens, close on
 * Escape, and keep Tab cycling inside while it is open. No external dialog
 * dependency; reduced-motion friendly because nothing animates by default.
 */
export function useDialogBehaviour(onClose: () => void): RefObject<HTMLDivElement | null> {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    dialog.focus();

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button:enabled, [href], input:enabled:not([type="hidden"]), select:enabled, textarea:enabled, [tabindex]',
      );
      const stops = [...focusable].filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0);
      const active = document.activeElement;
      const first = stops[0] ?? dialog;
      const last = stops.at(-1) ?? dialog;
      if (!stops.some((stop) => stop === active) || active === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      const active = document.activeElement;
      // An overview jump can already have focused its destination.
      if (opener instanceof HTMLElement && opener.isConnected && (active === document.body || dialog.contains(active))) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  return dialogRef;
}
