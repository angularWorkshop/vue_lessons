export let mode = 'success';
let latency = 0;

export function setMode(nextMode) {
  mode = nextMode;
}

export function setLatency(ms) {
  latency = ms;
}

export async function fetchLessons() {
  if (latency > 0) {
    await new Promise((resolve) => setTimeout(resolve, latency));
  }
  if (mode === 'error') {
    throw new Error('network');
  }
  if (mode === 'empty') {
    return [];
  }
  return [
    { id: 'l1', title: 'Vue Intro' },
    { id: 'l2', title: 'Router Lab' },
  ];
}
