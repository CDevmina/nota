import type { SiteSettings } from '@/lib/types';
import HeaderChrome from './HeaderChrome';
import MobileMenu from './MobileMenu';
import { WaitlistButton } from './Waitlist';

/**
 * Fixed header: wordmark, the section links, and the waitlist button. It hides
 * while scrolling down and flips light or dark to match the section under it
 * (see HeaderChrome).
 */
export default function SiteHeader({ settings }: { settings: SiteSettings | null }) {
  if (!settings) return null;
  const { brandName, headerLinks, cta } = settings;

  return (
    <>
      <HeaderChrome />
      <header className="site-header">
        <a href="#top" className="wordmark">
          {brandName}
        </a>
        <nav className="site-nav" aria-label="Primary">
          {headerLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              {...(link.isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="site-header__end">
          {cta ? <WaitlistButton label={cta.label} className="button--small hide-mobile" /> : null}
          <MobileMenu settings={settings} />
        </div>
      </header>
    </>
  );
}
