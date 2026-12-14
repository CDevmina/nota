import type { Field, TextField } from 'payload';

/** Every section gets one, so the header links survive a rename or a move. */
export const anchorId: TextField = {
  name: 'anchorId',
  type: 'text',
  admin: {
    description: 'Id the header links jump to, without the #. Keep it if you rename the section.',
  },
  validate: (value: string | null | undefined) =>
    !value || /^[a-z0-9-]+$/.test(value) || 'Use lowercase letters, numbers and dashes only.',
};

/** A colour the 3D renderer uses directly, so it has to be exactly #rrggbb. */
export const hexColor = (name: string, label: string): Field => ({
  name,
  label,
  type: 'text',
  required: true,
  admin: { description: 'As #rrggbb, for example #3a3e44.' },
  validate: (value: string | null | undefined) =>
    (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)) ||
    'Enter a colour as # followed by six hex digits.',
});

export const link: Field = {
  name: 'links',
  type: 'array',
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'href',
      type: 'text',
      required: true,
      admin: { description: 'A section link like #specs, or a full https:// address.' },
    },
    { name: 'isExternal', type: 'checkbox', label: 'Opens in a new tab' },
  ],
};
