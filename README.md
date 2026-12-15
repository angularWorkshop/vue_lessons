# Filters in the URL

## Task

`src/FiltersView.vue` is a course catalog with a `.search` input and a `.level` select (`all`, `beginner`, `advanced`). The list (`.course` items, `.count` line `N of 5 courses`, `.empty` text `No courses found`) already filters by them, but the filters live only in the component: a reload or a shared link loses them.

1. Read the search from `q` and the level from `level` in the address query (`/?q=vue&level=advanced`). An unknown level counts as `all`.
2. Write every change back to the query with `router.replace`, not `push`. An empty search and the `all` level stay out of the address.
3. When the address changes while the screen is open, the fields and the list follow it.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
