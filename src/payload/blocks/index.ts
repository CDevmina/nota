import type { Block } from 'payload';
import { anchorId } from '../fields';

/**
 * The page's sections. Each block maps to one React component in
 * SectionRenderer, by `blockType`. A step's pose is a select field, so an
 * editor can only pick something there's a clip for.
 */

export const Hero: Block = {
  slug: 'hero',
  labels: { singular: 'Hero', plural: 'Heroes' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    {
      name: 'heading',
      type: 'textarea',
      required: true,
      admin: { description: 'A line break here is kept on the page.' },
    },
    { name: 'intro', type: 'textarea', required: true },
    {
      name: 'countTo',
      type: 'number',
      required: true,
      defaultValue: 35,
      min: 1,
      max: 99,
      admin: { description: 'The number counts up to this while you scroll the hero, 1 to 99.' },
    },
    { name: 'countUnit', type: 'text', required: true, defaultValue: 'dB of noise gone' },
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

export const Steps: Block = {
  slug: 'steps',
  labels: { singular: 'Steps', plural: 'Steps' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    {
      name: 'steps',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      required: true,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        {
          name: 'pose',
          type: 'select',
          required: true,
          defaultValue: 'put-on',
          options: [
            { label: 'Putting them on', value: 'put-on' },
            { label: 'Close-up, eyes on the work', value: 'close-off' },
            { label: 'At the desk, late', value: 'stay' },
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
          name: 'items',
          type: 'array',
          required: true,
          fields: [{ name: 'label', type: 'text', required: true }],
        },
      ],
    },
  ],
};

export const Listen: Block = {
  slug: 'listen',
  labels: { singular: 'Listening modes', plural: 'Listening modes' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'modes',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      required: true,
      admin: { description: 'Each one is a button. With sound on, pressing it changes what you hear.' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'note', type: 'text' },
        {
          name: 'level',
          type: 'select',
          required: true,
          defaultValue: 'quiet',
          admin: { description: 'How much of the room gets through.' },
          options: [
            { label: 'Quiet: the room is gone', value: 'quiet' },
            { label: 'Aware: voices come through', value: 'aware' },
            { label: 'Open: everything comes through', value: 'open' },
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

export const sectionBlocks = [Hero, Statement, Steps, Listen, Specs, Closing];
