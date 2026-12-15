import type { Metadata } from 'next';
import { Fraunces, Hanken_Grotesk } from 'next/font/google';
import { getContent } from '@/lib/content';
import './globals.css';

// A light, high-contrast serif for anything said out loud, and a plain
// grotesque for everything you read or click.
const fraunces = Fraunces({
  variable: '--font-serif',
  subsets: ['latin'],
  axes: ['opsz'],
  display: 'swap',
});
const hanken = Hanken_Grotesk({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

/** SEO comes from the CMS, including whether search engines may index the page. */
export async function generateMetadata(): Promise<Metadata> {
  const { homepage } = await getContent();
  const seo = homepage.seo;
  const noindex = seo?.noindex ?? false;

  return {
    metadataBase: process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
      : undefined,
    title: seo?.metaTitle ?? 'Stint',
    description: seo?.metaDescription ?? undefined,
    robots: noindex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true },
    openGraph: {
      title: seo?.metaTitle,
      description: seo?.metaDescription,
      images: seo?.ogImage ? [{ url: seo.ogImage, width: 1200, height: 630 }] : undefined,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${hanken.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
