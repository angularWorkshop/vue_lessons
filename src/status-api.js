let latency = 0;
let failNext = false;

export const saveCalls = [];

export function setLatency(ms) {
  latency = ms;
}

export function failNextSave() {
  failNext = true;
}

export function resetApi() {
  latency = 0;
  failNext = false;
  saveCalls.length = 0;
}

export function saveStatus(id, status) {
  saveCalls.push({ id, status });
  const fail = failNext;
  failNext = false;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) reject(new Error('Server rejected the change'));
      else resolve({ id, status });
    }, latency);
  });
}
