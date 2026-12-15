import type { Block } from 'payload';
import { anchorId, hexColor } from '../fields';

/**
 * The page's sections. Each block maps to one React component in
 * SectionRenderer, by `blockType`. Poses and focus points are select fields,
 * so an editor can only pick something there's a photo for.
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
      name: 'dialMinutes',
      type: 'number',
      required: true,
      defaultValue: 25,
      min: 1,
      max: 90,
      admin: { description: 'How far the dial turns while you scroll the hero, 1 to 90.' },
    },
    { name: 'dialUnit', type: 'text', required: true, defaultValue: 'minutes' },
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
          defaultValue: 'twist',
          options: [
            { label: 'Twist: the dial turns', value: 'twist' },
            { label: 'Run: the light ring counts down', value: 'run' },
            { label: 'Flip: it turns face down', value: 'flip' },
          ],
        },
      ],
    },
  ],
};

export const Details: Block = {
  slug: 'details',
  labels: { singular: 'Details', plural: 'Details' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    {
      name: 'details',
      type: 'array',
      minRows: 1,
      maxRows: 5,
      required: true,
      admin: { description: 'Shown in this order, each with its own close-up.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        {
          name: 'focus',
          type: 'select',
          required: true,
          defaultValue: 'dial',
          options: [
            { label: 'The dial', value: 'dial' },
            { label: 'The light ring', value: 'ring' },
            { label: 'The base', value: 'base' },
            { label: 'The charging port', value: 'port' },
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

export const Finishes: Block = {
  slug: 'finishes',
  labels: { singular: 'Finishes', plural: 'Finishes' },
  admin: { group: 'Sections' },
  fields: [
    anchorId,
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'finishes',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      required: true,
      admin: { description: 'The first one is the colour the object wears across the page.' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'note', type: 'text' },
        {
          type: 'row',
          fields: [
            hexColor('bodyColor', 'Body'),
            hexColor('dialColor', 'Dial'),
            hexColor('ringColor', 'Lights'),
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

export const sectionBlocks = [Hero, Statement, Steps, Details, Specs, Finishes, Closing];
