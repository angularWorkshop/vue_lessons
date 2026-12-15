import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import DataTable from '../../src/DataTable.vue';

const columns = [
  { key: 'name', label: 'Student' },
  { key: 'score', label: 'Points', align: 'right', format: (row) => `${row.score}/100` },
];

const rows = [
  { id: 'a', name: 'Ivan', level: 'beginner', score: 10 },
  { id: 'b', name: 'Mira', level: 'advanced', score: 99 },
];

function cells(wrapper) {
  return wrapper.findAll('.data-row').map((row) => row.findAll('td').map((td) => td.text()));
}

describe('DataTable', () => {
  it('builds the header from the columns in their order', () => {
    const wrapper = mount(DataTable, { props: { columns, rows } });
    expect(wrapper.findAll('th').map((th) => th.text())).toEqual(['Student', 'Points']);
  });

  it('reads each cell by the column key and applies format', () => {
    const wrapper = mount(DataTable, { props: { columns, rows } });
    expect(cells(wrapper)).toEqual([
      ['Ivan', '10/100'],
      ['Mira', '99/100'],
    ]);
  });

  it('shows the raw value when a column has no format', () => {
    const wrapper = mount(DataTable, { props: { columns: [{ key: 'level', label: 'Level' }, { key: 'score', label: 'Score' }], rows } });
    expect(cells(wrapper)).toEqual([
      ['beginner', '10'],
      ['advanced', '99'],
    ]);
  });

  it('aligns right only the columns with align right', () => {
    const wrapper = mount(DataTable, { props: { columns, rows } });
    const header = wrapper.findAll('th');
    expect(header[0].classes()).not.toContain('align-right');
    expect(header[1].classes()).toContain('align-right');
    const firstRow = wrapper.get('.data-row').findAll('td');
    expect(firstRow[0].classes()).not.toContain('align-right');
    expect(firstRow[1].classes()).toContain('align-right');
  });

  it('shows the empty text across all columns when there are no rows', () => {
    const wrapper = mount(DataTable, { props: { columns, rows: [] } });
    expect(wrapper.findAll('.data-row')).toHaveLength(0);
    expect(wrapper.get('.empty').text()).toBe('No rows');
    expect(wrapper.get('.empty').attributes('colspan')).toBe('2');
  });

  it('uses the emptyText prop when it is given', () => {
    const wrapper = mount(DataTable, { props: { columns, rows: [], emptyText: 'Nobody yet' } });
    expect(wrapper.get('.empty').text()).toBe('Nobody yet');
  });

  it('emits sort with the column key on a header click', async () => {
    const wrapper = mount(DataTable, { props: { columns, rows } });
    await wrapper.findAll('.sort')[1].trigger('click');
    await wrapper.findAll('.sort')[0].trigger('click');
    expect(wrapper.emitted('sort')).toEqual([['score'], ['name']]);
  });
});

describe('App', () => {
  it('sorts the students after a click on a header', async () => {
    const wrapper = mount(App);
    expect(wrapper.findAll('.data-row').map((row) => row.get('td').text())).toEqual(['Nina', 'Oleg', 'Anna']);
    expect(wrapper.get('.sorted-by').text()).toBe('Sorted by: none');
    await wrapper.findAll('.sort')[2].trigger('click');
    expect(wrapper.get('.sorted-by').text()).toBe('Sorted by: score');
    expect(cells(wrapper).map((row) => row[2])).toEqual(['15 pts', '42 pts', '87 pts']);
  });
});
