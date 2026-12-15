import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import CatalogHero from '../../src/components/CatalogHero.vue';
import FilterSummary from '../../src/components/FilterSummary.vue';
import ProductList from '../../src/components/ProductList.vue';
import { catalogWorkspaceSeed } from '../../src/catalog-workspace-seed.js';

describe('catalog screen components', () => {
  it('passes the hero texts from the seed into CatalogHero', () => {
    const hero = mount(App).findComponent(CatalogHero);
    expect(hero.exists()).toBe(true);
    expect(hero.props()).toEqual({
      eyebrow: catalogWorkspaceSeed.eyebrow,
      title: catalogWorkspaceSeed.title,
      subtitle: catalogWorkspaceSeed.subtitle,
    });
  });

  it('passes the summary and the products into their components', () => {
    const wrapper = mount(App);
    expect(wrapper.findComponent(FilterSummary).props('summary')).toBe(catalogWorkspaceSeed.filterSummary);
    expect(wrapper.findComponent(ProductList).props('products')).toEqual(catalogWorkspaceSeed.products);
  });

  it('shows the whole screen from the seed in order: hero, summary, list', () => {
    const wrapper = mount(App);
    const sections = wrapper.findAll('main > section').map(section => section.classes()[0]);
    expect(sections).toEqual(['hero', 'summary', 'list']);
    expect(wrapper.get('h1').text()).toBe('Starter Product Library');
    expect(wrapper.get('.summary').text()).toBe('2 products • beginner track');
    expect(wrapper.findAll('.card h2').map(title => title.text())).toEqual(['Vue Kickoff', 'State Clinic']);
  });

  it('renders CatalogHero from its props alone', () => {
    const hero = mount(CatalogHero, {
      props: { eyebrow: 'Library', title: 'Spring Picks', subtitle: 'Three books for the weekend.' },
    });
    const paragraphs = hero.findAll('p').map(p => p.text());
    expect(hero.get('h1').text()).toBe('Spring Picks');
    expect(paragraphs).toEqual(['Library', 'Three books for the weekend.']);
    expect(hero.text()).not.toContain('Starter Product Library');
  });

  it('renders FilterSummary from its prop alone', () => {
    const summary = mount(FilterSummary, { props: { summary: '5 products • advanced track' } });
    expect(summary.get('.summary').text()).toBe('5 products • advanced track');
  });

  it('renders one card per product passed to ProductList', () => {
    const list = mount(ProductList, {
      props: {
        products: [
          { id: 'a', title: 'Router Basics', price: '990 ₽' },
          { id: 'b', title: 'Pinia Store', price: '1990 ₽' },
          { id: 'c', title: 'Testing Vue', price: '2490 ₽' },
        ],
      },
    });
    const cards = list.findAll('.card');
    expect(cards).toHaveLength(3);
    expect(cards[1].get('h2').text()).toBe('Pinia Store');
    expect(cards[1].get('p').text()).toBe('1990 ₽');
    expect(list.text()).not.toContain('Vue Kickoff');
  });

  it('renders no cards when ProductList gets an empty list', () => {
    const list = mount(ProductList, { props: { products: [] } });
    expect(list.find('.list').exists()).toBe(true);
    expect(list.findAll('.card')).toHaveLength(0);
  });
});
