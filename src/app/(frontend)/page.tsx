import { getContent } from '@/lib/content';
import SectionRenderer from '@/components/SectionRenderer';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SmoothScroll from '@/components/SmoothScroll';
import { WaitlistDialog } from '@/components/Waitlist';

/**
 * The page is built once and served as static HTML. Saving in the admin calls
 * revalidatePath('/'), so the next visit gets a fresh build of it. The
 * five-minute revalidate is only a backstop for a save that happened while
 * that hook couldn't run.
 */
export const revalidate = 300;

export default async function Home() {
  const { homepage, settings } = await getContent();

  if (!homepage.sections?.length) {
    return (
      <main className="empty-state">
        <p>No page content yet. Add sections in /admin.</p>
      </main>
    );
  }

  return (
    <>
      <SmoothScroll />
      <div className="progress" aria-hidden="true" />
      <SiteHeader settings={settings} />
      <main>
        <SectionRenderer sections={homepage.sections} />
      </main>
      <SiteFooter settings={settings} />
      <WaitlistDialog content={settings.waitlist} />
    </>
  );
}
