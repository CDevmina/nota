/**
 * The Stint 75's keys, row by row, as the page draws them: in the typing
 * test, where they light up as you type, and flattened into the exploded view.
 *
 * Widths are in key units (u). Every row adds up to 16u, so each row can be a
 * 64-column grid and a key spans `w * 4` columns. A key with no `code` is a
 * gap. `code` is the KeyboardEvent.code a real keyboard sends for that key;
 * `char` is what pressing it types, for keys that type something.
 */

export type Key = {
  code: string;
  label?: string;
  char?: string;
  w: number;
  /** Long keys sound lower and heavier. */
  heavy?: boolean;
};

const letters = (codes: string) =>
  [...codes].map((c): Key => ({ code: `Key${c.toUpperCase()}`, label: c, char: c, w: 1 }));

const fn = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i): Key => ({ code: `F${from + i}`, label: `f${from + i}`, w: 1 }));

const gap = (w: number): Key => ({ code: '', w });

export const rows: Key[][] = [
  [
    { code: 'Escape', label: 'esc', w: 1 },
    gap(0.5),
    ...fn(1, 4),
    gap(0.5),
    ...fn(5, 8),
    gap(0.5),
    ...fn(9, 12),
    gap(0.5),
    { code: 'Delete', label: 'del', w: 1 },
  ],
  [
    { code: 'Backquote', label: '`', char: '`', w: 1 },
    ...[...'1234567890'].map((d): Key => ({ code: `Digit${d}`, label: d, char: d, w: 1 })),
    { code: 'Minus', label: '-', char: '-', w: 1 },
    { code: 'Equal', label: '=', char: '=', w: 1 },
    { code: 'Backspace', label: 'back', w: 2, heavy: true },
    { code: 'Home', label: 'home', w: 1 },
  ],
  [
    { code: 'Tab', label: 'tab', w: 1.5 },
    ...letters('qwertyuiop'),
    { code: 'BracketLeft', label: '[', char: '[', w: 1 },
    { code: 'BracketRight', label: ']', char: ']', w: 1 },
    { code: 'Backslash', label: '\\', char: '\\', w: 1.5 },
    { code: 'PageUp', label: 'pg up', w: 1 },
  ],
  [
    { code: 'CapsLock', label: 'caps', w: 1.75 },
    ...letters('asdfghjkl'),
    { code: 'Semicolon', label: ';', char: ';', w: 1 },
    { code: 'Quote', label: "'", char: "'", w: 1 },
    { code: 'Enter', label: 'enter', w: 2.25, heavy: true },
    { code: 'PageDown', label: 'pg dn', w: 1 },
  ],
  [
    { code: 'ShiftLeft', label: 'shift', w: 2.25, heavy: true },
    ...letters('zxcvbnm'),
    { code: 'Comma', label: ',', char: ',', w: 1 },
    { code: 'Period', label: '.', char: '.', w: 1 },
    { code: 'Slash', label: '/', char: '/', w: 1 },
    { code: 'ShiftRight', label: 'shift', w: 1.75, heavy: true },
    { code: 'ArrowUp', label: '↑', w: 1 },
    { code: 'End', label: 'end', w: 1 },
  ],
  [
    { code: 'ControlLeft', label: 'ctrl', w: 1.25 },
    { code: 'MetaLeft', label: 'cmd', w: 1.25 },
    { code: 'AltLeft', label: 'alt', w: 1.25 },
    { code: 'Space', char: ' ', w: 6.25, heavy: true },
    { code: 'AltRight', label: 'alt', w: 1 },
    { code: 'Fn', label: 'fn', w: 1 },
    { code: 'ControlRight', label: 'ctrl', w: 1 },
    { code: 'ArrowLeft', label: '←', w: 1 },
    { code: 'ArrowDown', label: '↓', w: 1 },
    { code: 'ArrowRight', label: '→', w: 1 },
  ],
];

/** Where each key sits left to right, -1 to 1, for placing its sound. */
export const panOf = new Map<string, number>();
/** Which key types a given character, for lighting keys from a phone's keyboard. */
export const keyForChar = new Map<string, Key>();

for (const row of rows) {
  let x = 0;
  for (const key of row) {
    if (key.code) panOf.set(key.code, ((x + key.w / 2) / 16) * 2 - 1);
    if (key.char) keyForChar.set(key.char, key);
    x += key.w;
  }
}

/** Long keys, which sound lower and heavier. */
export const heavyKeys = new Set(rows.flat().filter((k) => k.heavy).map((k) => k.code));
