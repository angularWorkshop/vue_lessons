import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import DataCard from '../../src/DataCard.vue';

describe('DataCard', () => {
  it('shows the title as the header when no header slot is given', () => {
    const wrapper = mount(DataCard, { props: { title: 'Teams' } });
    expect(wrapper.get('.card-title').text()).toBe('Teams');
  });

  it('replaces the default header with the header slot', () => {
    const wrapper = mount(DataCard, {
      props: { title: 'Teams' },
      slots: { header: '<h3>Our teams</h3>' },
    });
    expect(wrapper.get('.card-header h3').text()).toBe('Our teams');
    expect(wrapper.find('.card-title').exists()).toBe(false);
  });

  it('puts the default slot into the body', () => {
    const wrapper = mount(DataCard, {
      props: { title: 'Teams' },
      slots: { default: '<p>Alpha</p><p>Beta</p>' },
    });
    expect(wrapper.findAll('.card-body p').map((p) => p.text())).toEqual(['Alpha', 'Beta']);
  });

  it('shows the default empty text instead of the body when empty', () => {
    const wrapper = mount(DataCard, {
      props: { title: 'Teams', empty: true },
      slots: { default: '<p>Alpha</p>' },
    });
    expect(wrapper.get('.card-empty').text()).toBe('Nothing here yet');
    expect(wrapper.find('.card-body').exists()).toBe(false);
    expect(wrapper.text()).not.toContain('Alpha');
  });

  it('replaces the empty text with the empty slot', () => {
    const wrapper = mount(DataCard, {
      props: { title: 'Teams', empty: true },
      slots: { empty: '<button>Invite</button>' },
    });
    expect(wrapper.get('.card-empty button').text()).toBe('Invite');
    expect(wrapper.get('.card-empty').text()).not.toContain('Nothing here yet');
  });

  it('renders the footer only when the actions slot is given', () => {
    const plain = mount(DataCard, { props: { title: 'Teams' } });
    expect(plain.find('.card-actions').exists()).toBe(false);
    const withActions = mount(DataCard, {
      props: { title: 'Teams' },
      slots: { actions: '<button>Save</button><button>Close</button>' },
    });
    expect(withActions.findAll('.card-actions button').map((b) => b.text())).toEqual(['Save', 'Close']);
  });
});

describe('App', () => {
  it('builds the catalog card from its own header, list and buttons', async () => {
    const wrapper = mount(App);
    const catalog = wrapper.get('.catalog');
    expect(catalog.get('h1').text()).toBe('Catalog 3');
    expect(catalog.findAll('.course')).toHaveLength(3);
    await catalog.get('.add').trigger('click');
    expect(catalog.get('.badge').text()).toBe('4');
    await catalog.get('.refresh').trigger('click');
    expect(catalog.get('.refreshed').text()).toBe('Refreshed 1');
  });

  it('turns the drafts empty state into a list after Create draft', async () => {
    const wrapper = mount(App);
    const drafts = wrapper.get('.drafts');
    expect(drafts.get('.card-empty').text()).toContain('No drafts yet.');
    await drafts.get('.create-draft').trigger('click');
    expect(drafts.find('.card-empty').exists()).toBe(false);
    expect(drafts.findAll('.draft').map((li) => li.text())).toEqual(['Draft 1']);
  });

  it('keeps the archive card on the defaults without a footer', () => {
    const wrapper = mount(App);
    const archive = wrapper.get('.archive');
    expect(archive.get('.card-title').text()).toBe('Archive');
    expect(archive.get('.card-empty').text()).toBe('Nothing here yet');
    expect(archive.find('.card-actions').exists()).toBe(false);
  });
});
