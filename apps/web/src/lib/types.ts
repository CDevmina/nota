/**
 * Shapes returned by the Strapi REST API, mirroring the schemas in
 * `apps/cms/src/components` and `apps/cms/src/api`.
 *
 * Kept hand-written rather than generated because Strapi's generated types
 * describe the *server* model (including draft/publish plumbing and populated
 * relations we never ask for), while these describe exactly what our queries
 * return. When a schema changes, this file changes with it.
 */

export interface StrapiImage {
  url: string;
  width: number;
  height: number;
  alternativeText: string | null;
  mime: string;
}

export interface Link {
  id: number;
  label: string;
  href: string;
  isExternal: boolean;
}

export interface Cta {
  label: string;
  productName: string | null;
  price: number | null;
  currency: string | null;
}

export interface OrderModal {
  title: string;
  description: string | null;
  emailPlaceholder: string;
  submitLabel: string;
  closeLabel: string;
  successMessage: string;
  errorMessage: string;
  requiredMessage: string;
}

export interface Credit {
  id: number;
  label: string;
  href: string | null;
}

export interface Seo {
  metaTitle: string;
  metaDescription: string;
  ogImage: StrapiImage | null;
  canonicalUrl: string | null;
  noindex: boolean;
}

export interface SiteSettings {
  brandName: string;
  headerLinks: Link[];
  cta: Cta | null;
  orderModal: OrderModal | null;
  footerTagline: string | null;
  footerNavTitle: string | null;
  footerLinks: Link[];
  copyright: string | null;
  credits: Credit[];
}

/* ------------------------------------------------------------------ sections */

interface SectionBase {
  id: number;
  anchorId: string | null;
}

export interface HeroSection extends SectionBase {
  __component: 'sections.hero';
  heading: string;
  intro: string;
  dialMinutes: number;
  dialUnit: string;
  scrollHint: string | null;
}

export interface StatementSection extends SectionBase {
  __component: 'sections.statement';
  text: string;
}

export type Pose = 'twist' | 'run' | 'flip';

export interface StepsSection extends SectionBase {
  __component: 'sections.steps';
  heading: string;
  steps: { id: number; title: string; body: string; pose: Pose }[];
}

export type Focus = 'dial' | 'ring' | 'base' | 'port';

export interface DetailsSection extends SectionBase {
  __component: 'sections.details';
  heading: string;
  details: { id: number; title: string; body: string; focus: Focus }[];
}

export interface SpecsSection extends SectionBase {
  __component: 'sections.specs';
  heading: string;
  groups: { id: number; title: string; items: { id: number; label: string }[] }[];
}

export interface Finish {
  id: number;
  name: string;
  note: string | null;
  bodyColor: string;
  dialColor: string;
  ringColor: string;
}

export interface FinishesSection extends SectionBase {
  __component: 'sections.finishes';
  heading: string;
  intro: string | null;
  finishes: Finish[];
}

export interface ClosingSection extends SectionBase {
  __component: 'sections.closing';
  heading: string;
  body: string | null;
  buttonLabel: string;
}

export type Section =
  | HeroSection
  | StatementSection
  | StepsSection
  | DetailsSection
  | SpecsSection
  | FinishesSection
  | ClosingSection;

export interface Homepage {
  seo: Seo | null;
  sections: Section[];
}
