let pending = [];

export function createDeferredSearch(query) {
  return new Promise((resolve, reject) => {
    pending.push({ query, resolve, reject });
  });
}

function take(query) {
  const index = pending.findIndex((entry) => entry.query === query);
  if (index === -1) return null;
  return pending.splice(index, 1)[0];
}

export function resolveSearch(query, items) {
  take(query)?.resolve(items);
}

export function rejectSearch(query, message) {
  take(query)?.reject(new Error(message));
}

export function resetSearches() {
  pending = [];
}
