import type { FieldErrors } from './useForm';

// TODO: describe the profile fields: name, email, age and newsletter.
export type ProfileForm = any;

export const emptyProfile: ProfileForm = { name: '', email: '', age: 18, newsletter: false };

export function validateProfile(values: ProfileForm): FieldErrors<ProfileForm> {
  // TODO: name is required, email has @, age is a whole number from 13 to 120.
  return {};
}
