import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import ReportTable from '../../src/ReportTable.vue';

const columns = [
  { key: 'title', label: 'Name' },
  { key: 'status', label: 'State' },
];

const rows = [
  { id: 'a', title: 'Login', status: 'ok' },
  { id: 'b', title: 'Export', status: 'fail' },
];

describe('ReportTable slots', () => {
  it('uses the slot for one column and the raw value for the others', () => {
    const wrapper = mount(ReportTable, {
      props: { columns, rows },
      slots: { 'cell-status': ({ value }) => h('b', `[${value}]`) },
    });
    const cells = wrapper.findAll('.report-row')[1].findAll('td');
    expect(cells[0].text()).toBe('Export');
    expect(cells[1].text()).toBe('[fail]');
    expect(wrapper.findAll('th').map((th) => th.text())).toEqual(['Name', 'State']);
  });

  it('passes row, value and index to the cell slot', () => {
    const wrapper = mount(ReportTable, {
      props: { columns, rows },
      slots: { 'cell-title': ({ row, value, index }) => `${index + 1}. ${value} (${row.id})` },
    });
    const titles = wrapper.findAll('.cell-title').map((cell) => cell.text());
    expect(titles).toEqual(['1. Login (a)', '2. Export (b)']);
  });

  it('shows No rows for an empty list and the empty slot when it is given', () => {
    const plain = mount(ReportTable, { props: { columns, rows: [] } });
    expect(plain.findAll('.report-row')).toHaveLength(0);
    expect(plain.get('.report-empty').text()).toBe('No rows');
    expect(plain.get('.report-empty td').attributes('colspan')).toBe('2');

    const custom = mount(ReportTable, {
      props: { columns, rows: [] },
      slots: { empty: 'Nothing to show' },
    });
    expect(custom.get('.report-empty').text()).toBe('Nothing to show');

    const filled = mount(ReportTable, { props: { columns, rows }, slots: { empty: 'Nothing to show' } });
    expect(filled.find('.report-empty').exists()).toBe(false);
  });
});

describe('report screen', () => {
  it('shows each status as an uppercase badge with a class per status', () => {
    const wrapper = mount(App);
    const badges = wrapper.findAll('.cell-status .status');
    expect(badges.map((badge) => badge.text())).toEqual(['OK', 'FAIL', 'SLOW']);
    expect(badges[0].classes()).toContain('status-ok');
    expect(badges[1].classes()).toContain('status-fail');
    expect(badges[2].classes()).toContain('status-slow');
  });

  it('shows the owner under the check title', () => {
    const wrapper = mount(App);
    const first = wrapper.findAll('.report-row')[0];
    expect(first.get('.cell-title strong').text()).toBe('Checkout');
    expect(first.get('.cell-title .owner').text()).toBe('Anna');
  });

  it('shows Retry only in rows that are not ok', () => {
    const wrapper = mount(App);
    const rowsOnScreen = wrapper.findAll('.report-row');
    expect(rowsOnScreen[0].find('.retry').exists()).toBe(false);
    expect(rowsOnScreen[1].get('.retry').text()).toBe('Retry');
    expect(rowsOnScreen[2].get('.retry').text()).toBe('Retry');
  });

  it('retries a row through the parent handler', async () => {
    const wrapper = mount(App);
    await wrapper.findAll('.report-row')[1].get('.retry').trigger('click');
    const second = wrapper.findAll('.report-row')[1];
    expect(second.get('.status').text()).toBe('OK');
    expect(second.find('.retry').exists()).toBe(false);
    expect(wrapper.get('.log').text()).toBe('Retried Payments');
  });

  it('shows All checks pass when the problem filter leaves no rows', async () => {
    const wrapper = mount(App);
    await wrapper.get('.only-problems').setValue(true);
    expect(wrapper.findAll('.report-row')).toHaveLength(2);
    expect(wrapper.find('.report-empty').exists()).toBe(false);

    await wrapper.get('.retry').trigger('click');
    await wrapper.get('.retry').trigger('click');
    expect(wrapper.findAll('.report-row')).toHaveLength(0);
    expect(wrapper.get('.report-empty').text()).toBe('All checks pass');
    expect(wrapper.get('.log').text()).toBe('Retried Search');
  });
});
