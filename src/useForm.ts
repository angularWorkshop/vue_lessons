import { computed, reactive, ref } from 'vue';
import type { Ref } from 'vue';

export type FieldErrors<T> = Partial<Record<keyof T, string>>;
export type Validator<T> = (values: T) => FieldErrors<T>;

export function useForm<T extends Record<keyof T, string | number | boolean>>(initial: T, validate: Validator<T>) {
  const values = reactive({ ...initial }) as T;
  const errors = ref({}) as Ref<FieldErrors<T>>;
  const keys = Object.keys(initial) as (keyof T)[];
  const dirty = computed(() => keys.some((key) => values[key] !== initial[key]));

  function setField<K extends keyof T>(key: K, value: T[K]): void {
    values[key] = value;
  }

  function submit(onValid: (result: T) => void): boolean {
    const snapshot = { ...values };
    errors.value = validate(snapshot);
    if (Object.keys(errors.value).length > 0) return false;
    onValid(snapshot);
    return true;
  }

  function reset(): void {
    Object.assign(values, initial);
    errors.value = {};
  }

  return { values, errors, dirty, setField, submit, reset };
}
