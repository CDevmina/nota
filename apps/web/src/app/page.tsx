import { getHomepage, getSiteSettings } from '@/lib/strapi';
import SectionRenderer from '@/components/SectionRenderer';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SmoothScroll from '@/components/SmoothScroll';
import { WaitlistDialog } from '@/components/Waitlist';

/**
 * Tag revalidation is the real mechanism: a Strapi webhook hits
 * /api/revalidate on publish and the page regenerates on the next request.
 *
 * This periodic revalidate is a backstop for the one case tags cannot cover:
 * a build that ran while Strapi was unreachable bakes an empty page, and
 * without it that page would stay empty until the next publish.
 */
export const revalidate = 300;

export default async function Home() {
  const [homepage, settings] = await Promise.all([getHomepage(), getSiteSettings()]);

  // Before content exists in Strapi there is nothing to render. Say so plainly
  // rather than shipping a blank page that looks like a deploy failure.
  if (!homepage?.sections?.length) {
    return (
      <main className="empty-state">
        <p>No page content published yet.</p>
      </main>
    );
  }

  return (
    <>
      <SmoothScroll />
      <SiteHeader settings={settings} />
      <main>
        <SectionRenderer sections={homepage.sections} />
      </main>
      <SiteFooter settings={settings} />
      {settings?.orderModal ? <WaitlistDialog content={settings.orderModal} /> : null}
    </>
  );
}
