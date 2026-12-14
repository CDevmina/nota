import type { Metadata } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import { getHomepage } from '@/lib/strapi';
import './globals.css';

// One family for everything. Its width axis does the work a second typeface
// would: condensed for the big numerals and headings, normal for reading.
const bricolage = Bricolage_Grotesque({
  variable: '--font-brico',
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
  display: 'swap',
});

/** SEO comes from Strapi, including whether search engines may index the page. */
export async function generateMetadata(): Promise<Metadata> {
  const homepage = await getHomepage();
  const seo = homepage?.seo;
  const noindex = seo?.noindex ?? false;

  return {
    title: seo?.metaTitle ?? 'Stint',
    description: seo?.metaDescription ?? undefined,
    alternates: seo?.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    robots: noindex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true },
    openGraph: seo?.ogImage?.url
      ? {
          title: seo.metaTitle,
          description: seo.metaDescription,
          images: [{ url: seo.ogImage.url }],
        }
      : undefined,
  };
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={bricolage.variable}
    >
      <body>{children}</body>
    </html>
  );
}
