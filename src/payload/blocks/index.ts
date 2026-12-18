import type { Block } from 'payload';
import { anchorId } from '../fields';

/**
 * The page's sections. Each block maps to one React component in
 * SectionRenderer, by `blockType`. Anything that picks footage or a drawing
 * (a moment's shot, a layer's part, a switch's feel) is a select field, so an
 * editor can only choose something the page knows how to show.
 */

export const Intro: Block = {
  slug: 'intro',
  labels: { singular: 'Opening', plural: 'Openings' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'eyebrow', type: 'text', admin: { description: 'Small line above the heading.' } },
    {
      name: 'heading',
      type: 'textarea',
      required: true,
      admin: {
        description:
          'Two lines, split by a line break. They sit either side of the video and part as it opens up.',
      },
    },
    { name: 'intro', type: 'textarea', required: true },
    { name: 'scrollHint', type: 'text' },
  ],
};

export const Statement: Block = {
  slug: 'statement',
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    {
      name: 'text',
      type: 'textarea',
      required: true,
      maxLength: 260,
      admin: { description: 'Fills in letter by letter as you scroll. Keep it to one screen.' },
    },
  ],
};

export const Layers: Block = {
  slug: 'layers',
  labels: { singular: 'Exploded view', plural: 'Exploded views' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'layers',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      required: true,
      admin: { description: 'Top to bottom. The board comes apart in this order as you scroll.' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'note', type: 'textarea', required: true },
        {
          name: 'part',
          type: 'select',
          required: true,
          defaultValue: 'keycaps',
          admin: { description: 'Which drawing stands for this layer.' },
          options: [
            { label: 'Keycaps', value: 'keycaps' },
            { label: 'Switches', value: 'switches' },
            { label: 'Plate', value: 'plate' },
            { label: 'Foam or gasket', value: 'foam' },
            { label: 'Circuit board', value: 'pcb' },
            { label: 'Case', value: 'case' },
          ],
        },
      ],
    },
  ],
};

export const TypeTest: Block = {
  slug: 'typetest',
  labels: { singular: 'Typing test', plural: 'Typing tests' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'sample',
      type: 'textarea',
      required: true,
      maxLength: 160,
      admin: { description: 'The line visitors type. Lowercase reads best.' },
    },
    {
      name: 'prompt',
      type: 'text',
      required: true,
      admin: { description: 'Shown on the pad before anyone starts.' },
    },
    {
      name: 'switches',
      type: 'array',
      minRows: 1,
      maxRows: 3,
      required: true,
      admin: {
        description: 'Each one is a button. With sound on, it changes what each key sounds like.',
      },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'note', type: 'text' },
        {
          name: 'feel',
          type: 'select',
          required: true,
          defaultValue: 'linear',
          options: [
            { label: 'Linear: one low thock', value: 'linear' },
            { label: 'Tactile: a bump, then the bottom', value: 'tactile' },
            { label: 'Clicky: a sharp click on the way down', value: 'clicky' },
          ],
        },
      ],
    },
  ],
};

export const Numbers: Block = {
  slug: 'numbers',
  labels: { singular: 'Numbers', plural: 'Numbers' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    {
      name: 'stats',
      type: 'array',
      minRows: 2,
      maxRows: 5,
      required: true,
      admin: { description: 'They slide past sideways as you scroll down, each one counting up.' },
      fields: [
        { name: 'value', type: 'number', required: true, min: 0 },
        {
          name: 'unit',
          type: 'text',
          admin: { description: 'Right after the number, e.g. Hz or %.' },
        },
        { name: 'label', type: 'text', required: true },
        { name: 'note', type: 'textarea' },
      ],
    },
  ],
};

export const Day: Block = {
  slug: 'day',
  labels: { singular: 'Through the day', plural: 'Through the day' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    {
      name: 'moments',
      type: 'array',
      minRows: 1,
      maxRows: 3,
      required: true,
      fields: [
        { name: 'time', type: 'text', required: true, admin: { description: 'e.g. 09:12' } },
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        {
          name: 'shot',
          type: 'select',
          required: true,
          defaultValue: 'hands',
          options: [
            { label: 'Hands, warm light', value: 'hands' },
            { label: 'Close on the keys', value: 'keys' },
            { label: 'Late, lit by the screen', value: 'late' },
          ],
        },
      ],
    },
  ],
};

export const Specs: Block = {
  slug: 'specs',
  labels: { singular: 'Specifications', plural: 'Specifications' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    {
      name: 'groups',
      type: 'array',
      required: true,
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'rows',
          type: 'array',
          required: true,
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'value', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
};

export const Closing: Block = {
  slug: 'closing',
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    {
      name: 'ticker',
      type: 'text',
      admin: { description: 'Runs across the screen on a loop, above the heading.' },
    },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    {
      name: 'buttonLabel',
      type: 'text',
      required: true,
      admin: { description: 'The button opens the waitlist.' },
    },
  ],
};

export const sectionBlocks = [Intro, Statement, Layers, TypeTest, Numbers, Day, Specs, Closing];
