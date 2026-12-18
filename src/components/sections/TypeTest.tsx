'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import KeyGrid from '../KeyGrid';
import { getSound } from '@/lib/sound';
import { heavyKeys, keyForChar, panOf, type Key } from '@/lib/keyboard-layout';
import type { Feel, TypeTestSection } from '@/lib/types';

type Score = { wpm: number; accuracy: number };

/**
 * The typing test. A real (invisible) input sits over the pad, so a physical
 * keyboard, a phone's keyboard and a screen reader all work as they would in
 * any text field. Keys on the drawn board light up from the physical key that
 * was pressed; a phone's keyboard sends no key codes, so there the key is
 * found from the character that arrived. The drawn keys can be clicked too.
 */
export default function TypeTest({ section }: { section: TypeTestSection }) {
  const { sample, switches } = section;
  const [typed, setTyped] = useState('');
  const [down, setDown] = useState<ReadonlySet<string>>(new Set());
  const [choice, setChoice] = useState(0);
  const [focused, setFocused] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [score, setScore] = useState<Score | null>(null);
  const started = useRef(0);
  const lastKeydown = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const feel: Feel = switches[choice]?.feel ?? 'linear';
  const done = typed.length >= sample.length;

  useEffect(() => getSound().subscribe(setSoundOn), []);
  useEffect(() => getSound().setFeel(feel), [feel]);

  const hold = useCallback((code: string, on: boolean) => {
    setDown((prev) => {
      if (prev.has(code) === on) return prev;
      const next = new Set(prev);
      if (on) next.add(code);
      else next.delete(code);
      return next;
    });
  }, []);

  /** A key going down or up: lights it and plays it. */
  const strike = useCallback(
    (key: Pick<Key, 'code' | 'heavy'>, phase: 'down' | 'up') => {
      const pan = panOf.get(key.code) ?? 0;
      hold(key.code, phase === 'down');
      if (phase === 'down') getSound().press(pan, key.heavy);
      else getSound().release(pan, key.heavy);
    },
    [hold],
  );

  /** Press and let go straight away, for keys that only arrive as characters. */
  const tap = useCallback(
    (key: Key) => {
      strike(key, 'down');
      window.setTimeout(() => strike(key, 'up'), 90);
    },
    [strike],
  );

  const update = (next: string) => {
    const value = next.slice(0, sample.length);
    if (!started.current && value) started.current = performance.now();
    setTyped(value);

    if (value.length) {
      const minutes = (performance.now() - started.current) / 60000;
      const right = [...value].filter((c, i) => c === sample[i]).length;
      setScore({
        wpm: minutes > 0.02 ? Math.round(right / 5 / minutes) : 0,
        accuracy: Math.round((right / value.length) * 100),
      });
    } else {
      started.current = 0;
      setScore(null);
    }
  };

  const reset = () => {
    started.current = 0;
    setTyped('');
    setScore(null);
    inputRef.current?.focus();
  };

  return (
    <section id={section.anchorId || undefined} className="typetest">
      <div className="typetest__head">
        <h2 className="section-heading">{section.heading}</h2>
        {section.intro ? <p className="typetest__intro">{section.intro}</p> : null}
      </div>

      <div className="typetest__controls">
        <div className="switches" role="radiogroup" aria-label="Switch">
          {switches.map((s, i) => (
            <button
              key={s.id ?? i}
              type="button"
              role="radio"
              aria-checked={i === choice}
              className={`switch switch--${s.feel}`}
              onClick={() => {
                setChoice(i);
                getSound().setFeel(s.feel);
                getSound().press();
              }}
            >
              <span className="switch__stem" aria-hidden="true" />
              {s.name}
            </button>
          ))}
        </div>
        <p className="typetest__note" aria-live="polite">
          {switches[choice]?.note}
        </p>
        {!soundOn ? (
          <button type="button" className="typetest__sound" onClick={() => void getSound().toggle()}>
            Turn the sound on
          </button>
        ) : null}
      </div>

      <div className="pad" data-focused={focused || undefined} data-done={done || undefined}>
        <p className="pad__line" aria-hidden="true">
          {[...sample].map((c, i) => {
            const state =
              i < typed.length ? (typed[i] === c ? 'right' : 'wrong') : i === typed.length ? 'next' : '';
            return (
              <span key={i} className="pad__char" data-state={state || undefined}>
                {c}
              </span>
            );
          })}
        </p>
        <input
          ref={inputRef}
          className="pad__input"
          value={typed}
          aria-label={`Type this line: ${sample}`}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            setDown(new Set());
          }}
          onKeyDown={(e) => {
            if (e.repeat || !panOf.has(e.code)) return;
            lastKeydown.current = performance.now();
            strike({ code: e.code, heavy: heavyKeys.has(e.code) }, 'down');
          }}
          onKeyUp={(e) => {
            if (panOf.has(e.code)) strike({ code: e.code, heavy: heavyKeys.has(e.code) }, 'up');
          }}
          onChange={(e) => {
            const value = e.target.value;
            // No key code came with it (a phone's keyboard): light the key by its character.
            if (value.length > typed.length && performance.now() - lastKeydown.current > 60) {
              const key = keyForChar.get(value[value.length - 1].toLowerCase());
              if (key) tap(key);
            }
            update(value);
          }}
        />
        {!typed && !focused ? <p className="pad__prompt">{section.prompt}</p> : null}
        <dl className="pad__score" aria-live="polite">
          <div>
            <dt>wpm</dt>
            <dd>{score?.wpm ?? '–'}</dd>
          </div>
          <div>
            <dt>accuracy</dt>
            <dd>{score ? `${score.accuracy}%` : '–'}</dd>
          </div>
        </dl>
        {done ? (
          <button type="button" className="pad__again" onClick={reset}>
            Go again
          </button>
        ) : null}
      </div>

      <div className="board">
        <KeyGrid
          variant="live"
          down={down}
          onKey={(key, phase) => {
            strike(key, phase);
            if (phase !== 'down' || done) return;
            if (key.char) update(typed + key.char);
            else if (key.code === 'Backspace') update(typed.slice(0, -1));
          }}
        />
      </div>
    </section>
  );
}
