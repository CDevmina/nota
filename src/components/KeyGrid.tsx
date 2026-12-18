import type { CSSProperties } from 'react';
import { rows, type Key } from '@/lib/keyboard-layout';

/**
 * The board's keys on a 64-column grid per row (see keyboard-layout.ts). The
 * typing test draws it with legends and lights keys by `data-code`; the
 * exploded view draws it bare, as caps, switches or plate holes.
 */
export default function KeyGrid({
  variant,
  down,
  onKey,
}: {
  variant: 'caps' | 'switches' | 'holes' | 'live';
  /** Codes of the keys held down right now, for the live board. */
  down?: ReadonlySet<string>;
  /** Pressing an on-screen key, for the live board. */
  onKey?: (key: Key, phase: 'down' | 'up') => void;
}) {
  return (
    <div className={`keygrid keygrid--${variant}`} aria-hidden={variant !== 'live' || undefined}>
      {rows.map((row, r) => (
        <div className="keygrid__row" key={r}>
          {row.map((key, k) => {
            const style = { gridColumn: `span ${key.w * 4}` } as CSSProperties;
            if (!key.code) return <span key={k} style={style} />;
            if (variant !== 'live') return <span key={k} className="keygrid__key" style={style} />;
            return (
              <button
                key={k}
                type="button"
                tabIndex={-1}
                className="keygrid__key"
                style={style}
                data-code={key.code}
                data-down={down?.has(key.code) || undefined}
                aria-label={key.char === ' ' ? 'space' : key.label}
                onPointerDown={(e) => {
                  e.preventDefault();
                  onKey?.(key, 'down');
                }}
                onPointerUp={() => onKey?.(key, 'up')}
                onPointerLeave={(e) => {
                  if (e.buttons) onKey?.(key, 'up');
                }}
              >
                <span>{key.label}</span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
