import type { Schema, Struct } from '@strapi/strapi';

export interface DetailItem extends Struct.ComponentSchema {
  collectionName: 'components_detail_items';
  info: {
    description: 'One close-up.';
    displayName: 'Detail';
    icon: 'eye';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    focus: Schema.Attribute.Enumeration<['dial', 'ring', 'base', 'port']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'dial'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FinishItem extends Struct.ComponentSchema {
  collectionName: 'components_finish_items';
  info: {
    description: 'One colour option.';
    displayName: 'Finish';
    icon: 'brush';
  };
  attributes: {
    bodyColor: Schema.Attribute.String & Schema.Attribute.Required;
    dialColor: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    note: Schema.Attribute.String;
    ringColor: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsClosing extends Struct.ComponentSchema {
  collectionName: 'components_sections_closings';
  info: {
    description: 'Last screen before the footer, with the button that opens the waitlist.';
    displayName: 'Closing';
    icon: 'cursor';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    body: Schema.Attribute.Text;
    buttonLabel: Schema.Attribute.String & Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsDetails extends Struct.ComponentSchema {
  collectionName: 'components_sections_details';
  info: {
    description: 'Close-ups. The camera moves to each part as its text comes up.';
    displayName: 'Details';
    icon: 'search';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    details: Schema.Attribute.Component<'detail.item', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsFinishes extends Struct.ComponentSchema {
  collectionName: 'components_sections_finishes';
  info: {
    description: 'Colour options. Visitors click a finish to see the product in it.';
    displayName: 'Finishes';
    icon: 'brush';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    finishes: Schema.Attribute.Component<'finish.item', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
          min: 1;
        },
        number
      >;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    description: 'Opening screen. Scrolling turns the dial from 0 up to the minutes below.';
    displayName: 'Hero';
    icon: 'clock';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    dialMinutes: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 90;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<25>;
    dialUnit: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'minutes'>;
    heading: Schema.Attribute.Text & Schema.Attribute.Required;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    scrollHint: Schema.Attribute.String;
  };
}

export interface SectionsSpecs extends Struct.ComponentSchema {
  collectionName: 'components_sections_specs';
  info: {
    description: 'Grouped technical details.';
    displayName: 'Specifications';
    icon: 'layer';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    groups: Schema.Attribute.Component<'spec.group', true>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsStatement extends Struct.ComponentSchema {
  collectionName: 'components_sections_statements';
  info: {
    description: 'One large paragraph that fills in as you scroll past it.';
    displayName: 'Statement';
    icon: 'quote';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SectionsSteps extends Struct.ComponentSchema {
  collectionName: 'components_sections_steps';
  info: {
    description: 'How it works. The product acts out each step while the text changes.';
    displayName: 'Steps';
    icon: 'bulletList';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    steps: Schema.Attribute.Component<'step.item', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 1;
        },
        number
      >;
  };
}

export interface SharedCredit extends Struct.ComponentSchema {
  collectionName: 'components_shared_credits';
  info: {
    description: '';
    displayName: 'Credit';
    icon: 'user';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    description: '';
    displayName: 'CTA';
    icon: 'cursor';
  };
  attributes: {
    currency: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 3;
      }> &
      Schema.Attribute.DefaultTo<'$'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    price: Schema.Attribute.Decimal;
    productName: Schema.Attribute.String;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    description: '';
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedOrderModal extends Struct.ComponentSchema {
  collectionName: 'components_shared_order_modals';
  info: {
    description: 'Copy for the email signup dialog.';
    displayName: 'Waitlist form';
    icon: 'envelop';
  };
  attributes: {
    closeLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Close'>;
    description: Schema.Attribute.Text;
    emailPlaceholder: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'E-mail'>;
    errorMessage: Schema.Attribute.String & Schema.Attribute.Required;
    requiredMessage: Schema.Attribute.String & Schema.Attribute.Required;
    submitLabel: Schema.Attribute.String & Schema.Attribute.Required;
    successMessage: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    noindex: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    ogImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SpecGroup extends Struct.ComponentSchema {
  collectionName: 'components_spec_groups';
  info: {
    description: '';
    displayName: 'Spec Group';
    icon: 'layer';
  };
  attributes: {
    items: Schema.Attribute.Component<'spec.item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SpecItem extends Struct.ComponentSchema {
  collectionName: 'components_spec_items';
  info: {
    description: '';
    displayName: 'Spec Item';
    icon: 'bulletList';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface StepItem extends Struct.ComponentSchema {
  collectionName: 'components_step_items';
  info: {
    description: 'One step. The pose is what the product does while this step is on screen.';
    displayName: 'Step';
    icon: 'arrowRight';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    pose: Schema.Attribute.Enumeration<['twist', 'run', 'flip']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'twist'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'detail.item': DetailItem;
      'finish.item': FinishItem;
      'sections.closing': SectionsClosing;
      'sections.details': SectionsDetails;
      'sections.finishes': SectionsFinishes;
      'sections.hero': SectionsHero;
      'sections.specs': SectionsSpecs;
      'sections.statement': SectionsStatement;
      'sections.steps': SectionsSteps;
      'shared.credit': SharedCredit;
      'shared.cta': SharedCta;
      'shared.link': SharedLink;
      'shared.order-modal': SharedOrderModal;
      'shared.seo': SharedSeo;
      'spec.group': SpecGroup;
      'spec.item': SpecItem;
      'step.item': StepItem;
    }
  }
}
