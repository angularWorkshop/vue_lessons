const LEVELS = ['debug', 'info', 'warn', 'error'];

function readApiBaseUrl(value) {
  const url = (value ?? '/api').trim().replace(/\/+$/, '');
  if (!url.startsWith('/') && !/^https?:\/\//.test(url)) {
    throw new Error(`VITE_API_URL must be a path or an http(s) URL, got "${value}"`);
  }
  return url;
}

function readLogLevel(value, environment) {
  if (LEVELS.includes(value)) {
    return value;
  }
  return environment === 'production' ? 'warn' : 'debug';
}

export function createConfig(env) {
  const environment = env.MODE ?? 'development';
  return Object.freeze({
    apiBaseUrl: readApiBaseUrl(env.VITE_API_URL),
    appName: env.VITE_APP_NAME?.trim() || 'Vue Platform',
    environment,
    logLevel: readLogLevel(env.VITE_LOG_LEVEL, environment),
  });
}

export const config = createConfig(import.meta.env);
