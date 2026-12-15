# Runtime config and a safe client logger

A shop admin screen shows its config and logs events into a `Recent events` list. Values come from `.env` through Vite (`import.meta.env`). Right now the app uses the raw env and logs everything, tokens included.

## Task

1. `src/config.js`: `createConfig(env)` returns a frozen object with exactly `apiBaseUrl` (default `/api`, no trailing slash, must be a path or an http(s) URL, otherwise an error mentioning `VITE_API_URL`), `appName` (default `Vue Platform`), `environment` (from `MODE`, default `development`) and `logLevel` (`debug`/`info`/`warn`/`error`; otherwise `warn` in production and `debug` elsewhere). `config` is built from `import.meta.env`.
2. `src/logger.js`: `createLogger(config, sink)` returns `debug`, `info`, `warn`, `error`; skips messages below `config.logLevel`; writes `[<appName>] <message>` and the details to the matching sink method; values under keys with `token`, `secret`, `password` or `authorization` (any case, nested too) become `[hidden]`, the original details stay untouched.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
