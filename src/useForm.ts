import { computed, reactive, ref } from 'vue';

// TODO: describe field errors and the validator with the form type, without any.
export type FieldErrors<T> = any;
export type Validator<T> = any;

// TODO: make the form generic, so values, setField and submit know the type of every field.
export function useForm(initial: any, validate: any) {
  const values: any = reactive({ ...initial });
  const errors = ref<any>({});
  const dirty = computed(() => false);

  function setField(key: any, value: any) {
    values[key] = value;
  }

  function submit(onValid: (result: any) => void) {
    onValid(values);
    return true;
  }

  function reset() {
    // TODO: bring back the initial values and clear the errors.
  }

  return { values, errors, dirty, setField, submit, reset };
}
