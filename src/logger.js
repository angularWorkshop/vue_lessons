const SECRET_KEY = /token|secret|password|authorization/i;
const LIMIT = 50;
const entries = [];

function redact(details) {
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

function write(level, message, details = {}) {
  const entry = { level, message, details: redact(details) };
  entries.push(entry);
  if (entries.length > LIMIT) {
    entries.shift();
  }
  console[level](`[platform] ${message}`, entry.details);
}

export const logger = {
  info: (message, details) => write('info', message, details),
  warn: (message, details) => write('warn', message, details),
  error: (message, details) => write('error', message, details),
};

export function getLogEntries() {
  return entries.slice();
}

export function clearLog() {
  entries.length = 0;
}
