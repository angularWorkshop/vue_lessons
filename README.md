# Search Box v-model

## Task

`src/App.vue` keeps the query in `screen.query` and already filters `screen.lessons` by it. `src/components/SearchBox.vue` renders the `Search` input, but it is not connected to the parent: typing does nothing.

1. `SearchBox` declares the `modelValue` prop and shows it as the input value.
2. On every input, `SearchBox` emits `update:modelValue` with the typed text. It never changes its own prop.
3. `App.vue` connects the component to `screen.query` with `v-model`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
