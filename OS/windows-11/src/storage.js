// The page runs in a sandbox without an origin, where the browser's own localStorage throws.
// This one keeps the same methods and forgets everything on reload.
const items = new Map();

Object.defineProperty(window, "localStorage", {
  value: {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, String(value)),
    removeItem: (key) => items.delete(key),
    clear: () => items.clear(),
  },
});
