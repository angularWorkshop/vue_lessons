import type { FieldErrors } from './useForm';

export interface ProfileForm {
  name: string;
  email: string;
  age: number;
  newsletter: boolean;
}

export const emptyProfile: ProfileForm = { name: '', email: '', age: 18, newsletter: false };

export function validateProfile(values: ProfileForm): FieldErrors<ProfileForm> {
  const errors: FieldErrors<ProfileForm> = {};
  if (values.name.trim() === '') errors.name = 'Name is required';
  if (!values.email.includes('@')) errors.email = 'Email looks wrong';
  if (!Number.isInteger(values.age) || values.age < 13 || values.age > 120) errors.age = 'Age must be from 13 to 120';
  return errors;
}
