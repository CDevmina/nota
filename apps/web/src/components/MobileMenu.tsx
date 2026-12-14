'use client';

import { useEffect, useState } from 'react';
import type { SiteSettings } from '@/lib/types';
import { WaitlistButton } from './Waitlist';

/** Below 900px the links move into a full-screen menu. */
export default function MobileMenu({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        className="mobile-menu__toggle"
      >
        {open ? 'Close' : 'Menu'}
      </button>

      {open ? (
        <div id="mobile-menu-panel" className="mobile-menu__panel">
          <nav aria-label="Mobile">
            {settings.headerLinks.map((link) => (
              <a key={link.id} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
          {settings.cta ? (
            <div onClick={() => setOpen(false)}>
              <WaitlistButton label={settings.cta.label} className="button--light" />
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
