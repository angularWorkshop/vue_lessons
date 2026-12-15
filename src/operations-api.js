export let mode = 'success';
export const requests = [];
const latencies = new Map();

export function setMode(nextMode) {
  mode = nextMode;
}

export function setLatency(query, ms) {
  latencies.set(query, ms);
}

export function resetApi() {
  mode = 'success';
  latencies.clear();
  requests.length = 0;
}

export async function fetchOperations(query) {
  requests.push(query);
  const latency = latencies.get(query) ?? 0;
  if (latency > 0) {
    await new Promise((resolve) => setTimeout(resolve, latency));
  }
  if (mode === 'error') {
    throw new Error('network');
  }
  if (mode === 'empty') {
    return [];
  }
  const topic = query || 'queue';
  return [{ id: `op-${topic}`, title: `Review ${topic}` }];
}
