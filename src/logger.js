const LEVELS = ['debug', 'info', 'warn', 'error'];
const SECRET_KEY = /token|secret|password|authorization/i;

export function redact(details) {
  const safe = {};
  for (const [key, value] of Object.entries(details)) {
    if (SECRET_KEY.test(key)) {
      safe[key] = '[hidden]';
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      safe[key] = redact(value);
    } else {
      safe[key] = value;
    }
  }
  return safe;
}

export function createLogger(config, sink = console) {
  const minLevel = LEVELS.indexOf(config.logLevel);

  function write(level, message, details = {}) {
    if (LEVELS.indexOf(level) < minLevel) {
      return;
    }
    sink[level](`[${config.appName}] ${message}`, redact(details));
  }

  return {
    debug: (message, details) => write('debug', message, details),
    info: (message, details) => write('info', message, details),
    warn: (message, details) => write('warn', message, details),
    error: (message, details) => write('error', message, details),
  };
}
