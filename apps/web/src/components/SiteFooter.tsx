import type { SiteSettings } from '@/lib/types';

export default function SiteFooter({ settings }: { settings: SiteSettings | null }) {
  if (!settings) return null;

  return (
    <footer className="site-footer" data-surface="dark">
      <div className="site-footer__top">
        <p className="site-footer__brand">{settings.brandName}</p>
        {settings.footerTagline ? (
          <p className="site-footer__tagline">{settings.footerTagline}</p>
        ) : null}
        {settings.footerLinks.length > 0 ? (
          <nav aria-labelledby="footer-nav-title" className="site-footer__nav">
            <h2 id="footer-nav-title">{settings.footerNavTitle}</h2>
            <ul>
              {settings.footerLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
      <div className="site-footer__bottom">
        {settings.copyright ? <p>{settings.copyright}</p> : null}
        <ul>
          {settings.credits.map((credit) => (
            <li key={credit.id}>
              {credit.href ? (
                <a href={credit.href} target="_blank" rel="noreferrer">
                  {credit.label}
                </a>
              ) : (
                credit.label
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
