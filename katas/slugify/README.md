# slugify

Turn a title into a URL-friendly slug.

- Lowercase everything.
- Strip accents: `"Crème Brûlée"` → `"creme-brulee"`.
- Every run of characters that isn't `a-z` or `0-9` becomes a single `-`.
- No leading or trailing `-`.
- Empty or symbol-only input returns `""`.

Example: `slugify("Hello, World!")` → `"hello-world"`
