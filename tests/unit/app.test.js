import { describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { failNext } from '../../src/api.ts';
import { useCollection } from '../../src/useCollection.ts';

const books = [
  { id: 'b1', title: 'Dune' },
  { id: 'b2', title: 'Solaris' },
];

function okLoader() {
  return Promise.resolve(books.map((book) => ({ ...book })));
}

function failingLoader() {
  return Promise.reject(new Error('Shelf is offline'));
}

describe('useCollection', () => {
  it('starts idle and empty', () => {
    const shelf = useCollection(okLoader);
    expect(shelf.status.value).toBe('idle');
    expect(shelf.items.value).toEqual([]);
    expect(shelf.error.value).toBe(null);
    expect(shelf.count.value).toBe(0);
  });

  it('is loading during the request and success after it', async () => {
    const shelf = useCollection(okLoader);
    const pending = shelf.load();
    expect(shelf.status.value).toBe('loading');
    await pending;
    expect(shelf.status.value).toBe('success');
    expect(shelf.items.value.map((book) => book.title)).toEqual(['Dune', 'Solaris']);
    expect(shelf.count.value).toBe(2);
  });

  it('stores the error message when the loader fails', async () => {
    const shelf = useCollection(failingLoader);
    await shelf.load();
    expect(shelf.status.value).toBe('error');
    expect(shelf.error.value).toBe('Shelf is offline');
    expect(shelf.items.value).toEqual([]);
  });

  it('clears the old error on the next load', async () => {
    let fail = true;
    const shelf = useCollection(() => (fail ? failingLoader() : okLoader()));
    await shelf.load();
    fail = false;
    const pending = shelf.load();
    expect(shelf.error.value).toBe(null);
    await pending;
    expect(shelf.status.value).toBe('success');
  });

  it('finds an item by id and returns undefined for an unknown id', async () => {
    const shelf = useCollection(okLoader);
    await shelf.load();
    expect(shelf.findById('b2')).toEqual({ id: 'b2', title: 'Solaris' });
    expect(shelf.findById('nope')).toBeUndefined();
  });

  it('removes an item by id and ignores an unknown id', async () => {
    const shelf = useCollection(okLoader);
    await shelf.load();
    shelf.remove('b1');
    expect(shelf.items.value.map((book) => book.id)).toEqual(['b2']);
    expect(shelf.count.value).toBe(1);
    shelf.remove('nope');
    expect(shelf.count.value).toBe(1);
  });
});

describe('App', () => {
  it('shows two independent collections after loading', async () => {
    const wrapper = mount(App);
    await flushPromises();
    expect(wrapper.get('.course-status').text()).toBe('Courses: success');
    expect(wrapper.findAll('.course').map((li) => li.find('span').text())).toEqual([
      'Vue Intro (12 lessons)',
      'Pinia (6 lessons)',
    ]);
    expect(wrapper.findAll('.author').map((li) => li.text())).toEqual(['Nina']);
    await wrapper.get('.remove').trigger('click');
    expect(wrapper.get('.course-count').text()).toBe('Total: 1');
    expect(wrapper.findAll('.author')).toHaveLength(1);
  });

  it('shows the authors error and loads them again on Retry', async () => {
    failNext('authors');
    const wrapper = mount(App);
    await flushPromises();
    expect(wrapper.get('.author-status').text()).toBe('Authors: error');
    expect(wrapper.get('.author-error').text()).toContain('Authors are unavailable');
    expect(wrapper.get('.course-status').text()).toBe('Courses: success');
    await wrapper.get('.retry').trigger('click');
    await flushPromises();
    expect(wrapper.find('.author-error').exists()).toBe(false);
    expect(wrapper.findAll('.author').map((li) => li.text())).toEqual(['Nina']);
  });
});
