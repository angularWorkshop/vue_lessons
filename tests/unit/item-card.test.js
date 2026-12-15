import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import ItemCard from '../../src/ItemCard.vue';

const item = { id: 'x1', title: 'Spare keys' };

describe('ItemCard', () => {
  it('shows the item title when no default slot is given', () => {
    const wrapper = mount(ItemCard, { props: { item } });
    expect(wrapper.get('.item-title').text()).toBe('Spare keys');
  });

  it('renders the default slot with the item from the slot props', () => {
    const wrapper = mount(ItemCard, {
      props: { item },
      slots: { default: ({ item: card }) => `#${card.id}` },
    });
    expect(wrapper.get('.item-title').text()).toBe('#x1');
  });

  it('emits remove with the item id', async () => {
    const wrapper = mount(ItemCard, { props: { item } });
    await wrapper.get('.remove').trigger('click');
    expect(wrapper.emitted('remove')).toEqual([['x1']]);
  });

  it('asks before removing when confirm is set', async () => {
    const wrapper = mount(ItemCard, { props: { item, confirm: true } });
    await wrapper.get('.remove').trigger('click');
    expect(wrapper.emitted('remove')).toBeUndefined();
    expect(wrapper.get('.confirm-text').text()).toBe('Sure?');

    await wrapper.get('.yes').trigger('click');
    expect(wrapper.emitted('remove')).toEqual([['x1']]);
    expect(wrapper.find('.confirm-text').exists()).toBe(false);
  });

  it('does not emit when the confirmation is cancelled', async () => {
    const wrapper = mount(ItemCard, { props: { item, confirm: true } });
    await wrapper.get('.remove').trigger('click');
    await wrapper.get('.no').trigger('click');
    expect(wrapper.emitted('remove')).toBeUndefined();
    expect(wrapper.find('.remove').exists()).toBe(true);
  });

  it('replaces the Remove button with the actions slot', async () => {
    const wrapper = mount(ItemCard, {
      props: { item },
      slots: { actions: '<button class="custom">Archive</button>' },
    });
    expect(wrapper.find('.remove').exists()).toBe(false);
    expect(wrapper.get('.custom').text()).toBe('Archive');
  });
});
