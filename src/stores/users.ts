import { defineStore } from 'pinia';

// TODO: describe the roles and the user, and type the getter and the actions.
export type Role = any;
export type User = any;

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
    byId: (state) => (id: any): any => state.users.find((user: any) => user.id == id),
  },
  actions: {
    rename(id: any, name: any): any {
      this.byId(id).name = name;
      return true;
    },
    setRole(id: any, role: any) {
      this.byId(id).role = role;
    },
  },
});
