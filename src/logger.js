// TODO: the logger writes everything as is. Respect the configured level,
// put the app name in front of the message, and never let secret values through.
export function createLogger(config, sink = console) {
  return {
    debug: (message, details) => sink.debug(message, details),
    info: (message, details) => sink.info(message, details),
    warn: (message, details) => sink.warn(message, details),
    error: (message, details) => sink.error(message, details),
  };
}
