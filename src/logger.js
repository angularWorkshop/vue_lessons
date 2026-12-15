// TODO: keep the recent entries for the support team, cap how many are kept,
// and make sure no secret ever reaches the console or the entries.
export const logger = {
  info: (message, details) => console.info(message, details),
  warn: (message, details) => console.warn(message, details),
  error: (message, details) => console.error(message, details),
};

export function getLogEntries() {
  return [];
}

export function clearLog() {}
