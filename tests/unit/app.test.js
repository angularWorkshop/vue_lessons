import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import OfferCard from '../../src/components/OfferCard.vue';
import { offerSeed } from '../../src/offer-seed.js';

const currentDir = dirname(fileURLToPath(import.meta.url));
const childPath = resolve(currentDir, '../../src/components/OfferCard.vue');
const initialSeed = { ...offerSeed };

afterEach(() => {
  Object.assign(offerSeed, initialSeed);
});

describe('presentational offer card', () => {
  it('shows the VIP card with the discounted price', () => {
    const card = mount(App).get('.offer-card');
    const paragraphs = card.findAll('p').map(p => p.text());
    expect(card.attributes('data-tone')).toBe('accent');
    expect(card.get('h2').text()).toBe('Vue Deep Dive');
    expect(paragraphs).toEqual(['VIP offer', '1290 ₽']);
  });

  it('passes ready texts from the parent instead of the raw offer', () => {
    const card = mount(App).findComponent(OfferCard);
    expect(card.props()).toEqual({
      title: 'Vue Deep Dive',
      badgeText: 'VIP offer',
      priceText: '1290 ₽',
      tone: 'accent',
    });
  });

  it('prepares a regular offer in the parent when the seed is not VIP', () => {
    offerSeed.isVip = false;
    offerSeed.extraDiscount = 0;
    const card = mount(App).findComponent(OfferCard);
    expect(card.props()).toEqual({
      title: 'Vue Deep Dive',
      badgeText: 'Regular offer',
      priceText: '1590 ₽',
      tone: 'neutral',
    });
    expect(card.attributes('data-tone')).toBe('neutral');
  });

  it('renders a card from its four props alone', () => {
    const card = mount(OfferCard, {
      props: { title: 'Router Basics', badgeText: 'Regular offer', priceText: '990 ₽', tone: 'neutral' },
    });
    expect(card.get('.offer-card').attributes('data-tone')).toBe('neutral');
    expect(card.get('h2').text()).toBe('Router Basics');
    expect(card.findAll('p').map(p => p.text())).toEqual(['Regular offer', '990 ₽']);
  });

  it('shows the price text as given without applying any discount', () => {
    const card = mount(OfferCard, {
      props: { title: 'Pinia Store', badgeText: 'Gift', priceText: 'Free', tone: 'accent' },
    });
    expect(card.text()).toContain('Free');
    expect(card.text()).toContain('Gift');
    expect(card.text()).not.toContain('₽');
  });

  it('updates the card when the parent passes new props', async () => {
    const card = mount(OfferCard, {
      props: { title: 'Testing Vue', badgeText: 'VIP offer', priceText: '2190 ₽', tone: 'accent' },
    });
    await card.setProps({ badgeText: 'Regular offer', priceText: '2490 ₽', tone: 'neutral' });
    expect(card.get('.offer-card').attributes('data-tone')).toBe('neutral');
    expect(card.findAll('p').map(p => p.text())).toEqual(['Regular offer', '2490 ₽']);
  });

  it('does not import the pricing policy inside the card', () => {
    expect(readFileSync(childPath, 'utf8')).not.toContain('offer-policy');
  });
});
