import { reactive } from 'vue';

const initialOperations = [
  { id: 'op-1', title: 'Refund order 1042', status: 'open' },
  { id: 'op-2', title: 'Check payout batch', status: 'open' },
  { id: 'op-3', title: 'Close duplicate ticket', status: 'done' },
];

export const operations = reactive(initialOperations.map((operation) => ({ ...operation })));

export function resetOperations() {
  operations.splice(0, operations.length, ...initialOperations.map((operation) => ({ ...operation })));
}

export function findOperation(id) {
  return operations.find((operation) => operation.id === id) ?? null;
}

export function renameOperation(id, title) {
  const operation = findOperation(id);
  if (operation) {
    operation.title = title;
  }
}
