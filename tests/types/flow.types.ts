import { parseUserId } from '../../src/route-types';
import { useUsersStore } from '../../src/stores/users';
import type { Role, User } from '../../src/stores/users';

export const id: number | null = parseUserId('42');
export const fromList: number | null = parseUserId(['5', '6']);
export const none: number | null = parseUserId(undefined);

const store = useUsersStore();
export const found: User | undefined = store.byId(1);
export const renamed: boolean = store.rename(1, 'Ann');
export const role: Role = 'admin';
store.setRole(1, role);

// @ts-expect-error the parsed id may be null
export const surelyNumber: number = parseUserId('42');

// @ts-expect-error a route param is a string, not a number
parseUserId(42);

// @ts-expect-error ids in the store are numbers
store.byId('1');

// @ts-expect-error byId may return undefined
export const surelyFound: User = store.byId(1);

// @ts-expect-error there is no owner role
store.setRole(1, 'owner');

// @ts-expect-error rename takes a name string
store.rename(1, 42);

// @ts-expect-error a user role comes from the list
export const boss: User = { id: 4, name: 'Ivan', role: 'boss' };
