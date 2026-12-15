// TODO: turn the raw env into one small config the app can rely on:
// only the fields it needs, defaults for missing values, a check of the API address,
// a log level that fits the environment, and no way to change it later.
export function createConfig(env) {
  return env;
}

export const config = createConfig(import.meta.env);
