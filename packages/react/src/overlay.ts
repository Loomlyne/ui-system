import * as React from 'react';

/* Keyboard and focus for overlays (Dialog, Drawer, Popover, Menu). No dependencies. */

const FOCUSABLE = [
  'a[href]', 'button:not([disabled])', 'input:not([disabled]):not([type="hidden"])', 'select:not([disabled])',
  'textarea:not([disabled])', '[tabindex]:not([tabindex="-1"])', '[contenteditable="true"]',
].join(',');

export const focusables = (root: HTMLElement | null): HTMLElement[] =>
  root ? Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => !el.hasAttribute('inert') && el.getAttribute('aria-hidden') !== 'true') : [];

/** Remembers what had focus when `active` turned on and gives focus back when it turns off or unmounts. */
export function useRestoreFocus(active: boolean) {
  React.useEffect(() => {
    if (!active || typeof document === 'undefined') return;
    const prev = document.activeElement as HTMLElement | null;
    return () => {
      if (prev && typeof prev.focus === 'function' && prev.isConnected) prev.focus({ preventScroll: true });
    };
  }, [active]);
}

export interface TrapOptions {
  /** Keep Tab inside (Dialog, Drawer). Popover and Menu leave it off: Tab moves on. */
  trap?: boolean;
  /** Called on Escape. */
  onEscape?: () => void;
  /** Move focus into the panel when it opens: 'first' focusable, or the panel itself. */
  initial?: 'first' | 'panel' | 'none';
}

/** Escape closes, focus moves in on open and back to the trigger on close, Tab optionally stays inside. */
export function useOverlayFocus<T extends HTMLElement>(ref: React.RefObject<T | null>, active: boolean, { trap = false, onEscape, initial = 'first' }: TrapOptions = {}) {
  const esc = React.useRef(onEscape);
  esc.current = onEscape;
  useRestoreFocus(active && initial !== 'none');
  React.useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    if (initial !== 'none' && !el.contains(document.activeElement)) {
      const first = initial === 'first' ? focusables(el)[0] : undefined;
      (first ?? el).focus({ preventScroll: true });
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && esc.current) { e.stopPropagation(); e.preventDefault(); esc.current(); return; }
      if (e.key !== 'Tab' || !trap) return;
      const list = focusables(el);
      if (!list.length) { e.preventDefault(); el.focus(); return; }
      const first = list[0], last = list[list.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === el)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, [ref, active, trap, initial]);
}

/** Arrow Up/Down, Home and End move between menu items; focus wraps. */
export function menuKeys(e: React.KeyboardEvent<HTMLElement>) {
  const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
  if (!keys.includes(e.key)) return;
  const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])'));
  if (!items.length) return;
  e.preventDefault();
  const i = items.indexOf(document.activeElement as HTMLElement);
  const n = items.length;
  const next = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : e.key === 'ArrowDown' ? (i + 1 + n) % n : (i - 1 + n) % n;
  items[next].focus();
}

/** Closes when a pointer goes down outside every given element. */
export function useOutside(refs: Array<React.RefObject<HTMLElement | null>>, active: boolean, onOutside: () => void) {
  const cb = React.useRef(onOutside);
  cb.current = onOutside;
  React.useEffect(() => {
    if (!active || typeof document === 'undefined') return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (refs.every((r) => !r.current || !r.current.contains(t))) cb.current();
    };
    document.addEventListener('pointerdown', down);
    return () => document.removeEventListener('pointerdown', down);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
}
