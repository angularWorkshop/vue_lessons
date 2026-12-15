import DataTable from '../../src/DataTable.vue';
import type { Column, Row } from '../../src/types';

type Props = InstanceType<typeof DataTable>['$props'];

export const plain: Column = { key: 'name', label: 'Name' };
export const formatted: Column = { key: 'score', label: 'Score', align: 'right', format: (row) => `${row.score} pts` };
export const props: Props = { columns: [plain], rows: [], emptyText: 'Nothing yet', onSort: (key: keyof Row) => key };

// @ts-expect-error a column key must be a field of Row
export const typo: Column = { key: 'scroe', label: 'Score' };

// @ts-expect-error align is left or right
export const centered: Column = { key: 'name', label: 'Name', align: 'center' };

// @ts-expect-error format returns a string
export const numberFormat: Column = { key: 'score', label: 'Score', format: (row) => row.score };

// @ts-expect-error rows are required
export const noRows: Props = { columns: [plain] };

// @ts-expect-error every row needs all Row fields
export const partialRow: Props = { columns: [plain], rows: [{ id: 'u1', name: 'Nina' }] };

// @ts-expect-error sort sends a Row key, not a number
export const numberSort: Props = { columns: [plain], rows: [], onSort: (key: number) => key };
