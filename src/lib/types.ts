import type { Keyboard as Homepage, KeyboardSite as SiteSetting } from '@/payload-types';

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

export type IntroSection = BlockOf<'intro'>;
export type StatementSection = BlockOf<'statement'>;
export type LayersSection = BlockOf<'layers'>;
export type TypeTestSection = BlockOf<'typetest'>;
export type NumbersSection = BlockOf<'numbers'>;
export type DaySection = BlockOf<'day'>;
export type SpecsSection = BlockOf<'specs'>;
export type ClosingSection = BlockOf<'closing'>;

export type Part = LayersSection['layers'][number]['part'];
export type Feel = TypeTestSection['switches'][number]['feel'];
export type Shot = DaySection['moments'][number]['shot'];
