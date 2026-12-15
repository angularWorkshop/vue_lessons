// A fake backend for the StackBlitz preview: answers /api/* inside the browser.
// Tests do not load it: they mock fetch themselves.
const orders = [
  { id: 1, title: 'Desk lamp', status: 'open' },
  { id: 2, title: 'Office chair', status: 'closed' },
  { id: 3, title: 'Monitor arm', status: 'open' },
];

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export function installDemoServer() {
  const realFetch = window.fetch.bind(window);
  window.fetch = async (url, options = {}) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    if (url === '/api/login') {
      const { email, password } = JSON.parse(options.body || '{}');
      return email === 'anna@example.com' && password === 'secret'
        ? json({ name: 'Anna' })
        : json({ message: 'Unauthorized' }, 401);
    }
    if (url === '/api/orders') return json(orders);
    return realFetch(url, options);
  };
}
