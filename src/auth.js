import { reactive } from 'vue';

export const authState = reactive({
  isLoggedIn: false,
});

export function login() {
  authState.isLoggedIn = true;
}

export function logout() {
  authState.isLoggedIn = false;
}

export function resetAuth() {
  authState.isLoggedIn = false;
}
