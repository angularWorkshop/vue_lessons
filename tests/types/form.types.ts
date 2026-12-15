import { emptyProfile, validateProfile } from '../../src/profile';
import type { ProfileForm } from '../../src/profile';
import { useForm } from '../../src/useForm';
import type { FieldErrors, Validator } from '../../src/useForm';

const form = useForm(emptyProfile, validateProfile);

form.setField('age', 30);
form.setField('newsletter', true);
export const age: number = form.values.age;
export const nameError: string | undefined = form.errors.value.name;
export const someErrors: FieldErrors<ProfileForm> = { email: 'Email looks wrong' };
export const sent: boolean = form.submit((result) => result.name.trim());

// @ts-expect-error age is a number
form.setField('age', '30');

// @ts-expect-error there is no phone field
form.setField('phone', '123');

// @ts-expect-error errors exist only for form fields
export const phoneError: FieldErrors<ProfileForm> = { phone: 'Required' };

// @ts-expect-error a profile needs every field
export const partial: ProfileForm = { name: 'Nina' };

// @ts-expect-error values keep their types
export const ageText: string = form.values.age;

// @ts-expect-error a validator returns field errors, not a string
export const textValidator: Validator<ProfileForm> = () => 'Invalid';

// @ts-expect-error the initial values must match the validator
useForm({ title: '' }, validateProfile);
