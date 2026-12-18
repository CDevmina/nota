'use client';

import { useEffect, useState } from 'react';
import { getSound } from '@/lib/sound';

/**
 * Turns the page's sound on and off. Off until pressed, every visit: the page
 * never makes a noise nobody asked for.
 */
export default function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => getSound().subscribe(setOn), []);

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={on}
      onClick={() => void getSound().toggle()}
    >
      <span className="sound-toggle__bars" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {on ? 'Sound on' : 'Sound off'}
    </button>
  );
}
