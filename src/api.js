export async function login(email, password) {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    throw new Error(`Login failed: ${response.status}`);
  }
  return response.json();
}

export async function fetchOrders() {
  const response = await fetch('/api/orders');
  if (!response.ok) {
    throw new Error(`Orders failed: ${response.status}`);
  }
  return response.json();
}
