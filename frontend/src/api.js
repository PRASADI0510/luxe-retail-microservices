async function request(path, method = 'GET', body) {
  const res = await fetch('/api/' + path, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`${method} /api/${path} failed (${res.status}). Check that the service is running.`)
  // DELETE returns plain text, everything else JSON
  return method === 'DELETE' ? res.text() : res.json()
}
export const api = {
  list: r => request(r),
  get: (r, id) => request(`${r}/${id}`),
  create: (r, data) => request(r, 'POST', data),
  update: (r, id, data) => request(`${r}/${id}`, 'PUT', data),
  remove: (r, id) => request(`${r}/${id}`, 'DELETE'),
}
export const money = n => Number(n || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
