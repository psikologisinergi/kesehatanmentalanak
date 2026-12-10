const URL = import.meta.env.VITE_API_URL

async function call(action, payload = {}) {
  if (!URL) throw new Error('VITE_API_URL belum diatur')
  const res = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, ...payload }),
  })
  const data = await res.json()
  if (data.error) throw new Error(data.error)
  return data
}

export const api = {
  stats: () => call('stats'),
  submit: (data) => call('submit', { data }),
  result: (id) => call('result', { id }),
  note: (data) => call('note', { data }),
  rating: (data) => call('rating', { data }),
  login: (password) => call('login', { password }),
  list: (token) => call('list', { token }),
}
