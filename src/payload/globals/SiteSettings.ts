import type { GlobalConfig } from 'payload';
import { revalidateHome } from '../revalidate';

const navLinks = (name: string) => ({
  name,
  type: 'array' as const,
  fields: [
    { name: 'label', type: 'text' as const, required: true },
    {
      name: 'href',
      type: 'text' as const,
      required: true,
      admin: { description: 'A section link like #specs, or a full https:// address.' },
    },
    { name: 'isExternal', label: 'Opens in a new tab', type: 'checkbox' as const },
  ],
});

export const SiteSettings: GlobalConfig = {
  slug: 'keyboard-site',
  label: 'Header, footer and waitlist',
  access: { read: () => true },
  hooks: { afterChange: [revalidateHome] },
  fields: [
    {
      name: 'brandName',
      type: 'text',
      required: true,
      defaultValue: 'Stint',
      admin: { description: 'Shown as the wordmark in the header and footer.' },
    },
    navLinks('headerLinks'),
    {
      name: 'ctaLabel',
      label: 'Header button',
      type: 'text',
      required: true,
      admin: { description: 'The header button opens the waitlist.' },
    },
    {
      name: 'waitlist',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
        { name: 'emailPlaceholder', type: 'text', required: true },
        { name: 'submitLabel', type: 'text', required: true },
        { name: 'closeLabel', type: 'text', required: true },
        { name: 'successMessage', type: 'text', required: true },
        { name: 'errorMessage', type: 'text', required: true },
        { name: 'requiredMessage', type: 'text', required: true },
      ],
    },
    { name: 'footerTagline', type: 'textarea' },
    { name: 'footerNavTitle', type: 'text' },
    navLinks('footerLinks'),
    { name: 'copyright', type: 'text' },
    {
      name: 'credits',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text' },
      ],
    },
  ],
};
