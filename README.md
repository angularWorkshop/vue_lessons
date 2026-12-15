# Debounced live search

`src/App.vue` searches lessons with `searchLessons` from `src/api.js`. Right now every keystroke sends a request.

## Task

1. Send the request only after the user has stopped typing for 300 ms; only the last value goes out.
2. Send the trimmed query. An empty or space-only query sends nothing and clears the results.
3. A pending request is cancelled when the user clears the field or when the screen unmounts.
4. Results appear as `<li>` items once the answer arrives.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
