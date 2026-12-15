import { defineStore } from 'pinia';

export type Role = 'viewer' | 'editor' | 'admin';

export interface User {
  id: number;
  name: string;
  role: Role;
}

export const ROLES: Role[] = ['viewer', 'editor', 'admin'];

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [
      { id: 1, name: 'Nina', role: 'viewer' },
      { id: 2, name: 'Oleg', role: 'editor' },
      { id: 3, name: 'Anna', role: 'admin' },
    ] as User[],
  }),
  getters: {
    byId: (state) => (id: number): User | undefined => state.users.find((user) => user.id === id),
  },
  actions: {
    rename(id: number, name: string): boolean {
      const user = this.byId(id);
      const clean = name.trim();
      if (!user || clean === '') return false;
      user.name = clean;
      return true;
    },
    setRole(id: number, role: Role): void {
      const user = this.byId(id);
      if (user) user.role = role;
    },
  },
});
