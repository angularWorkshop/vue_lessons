import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import ItemCard from '../../src/ItemCard.vue';

// TODO: cover what ItemCard promises to the parent: props, the remove event, both slots and their fallbacks.
// tests/check/mutants.test.js runs these tests against the real code and against every broken copy in tests/mutants/.

describe('ItemCard', () => {
  it.todo('slots and fallbacks');
  it.todo('the remove event');
});
