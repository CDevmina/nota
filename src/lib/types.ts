import type { Homepage, SiteSetting } from '@/payload-types';

/**
 * Names the components use, all derived from the types Payload generates from
 * the CMS schema (`npm run generate:types`), so a schema change shows up here
 * as a type error instead of a blank section.
 */

export type { Homepage };
export type SiteSettings = SiteSetting;
export type WaitlistContent = SiteSetting['waitlist'];

export type Section = Homepage['sections'][number];
type BlockOf<K extends Section['blockType']> = Extract<Section, { blockType: K }>;

export type HeroSection = BlockOf<'hero'>;
export type StatementSection = BlockOf<'statement'>;
export type StepsSection = BlockOf<'steps'>;
export type DetailsSection = BlockOf<'details'>;
export type SpecsSection = BlockOf<'specs'>;
export type FinishesSection = BlockOf<'finishes'>;
export type ClosingSection = BlockOf<'closing'>;

export type Finish = FinishesSection['finishes'][number];
export type Pose = StepsSection['steps'][number]['pose'];
export type Focus = DetailsSection['details'][number]['focus'];
