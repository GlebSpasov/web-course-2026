// Клиентские функции запросов к собственному API (относительные пути: тот же origin, без CORS).
async function request(path, options = {}) {
  let res
  try {
    res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...options })
  } catch {
    throw new Error('Нет связи с сервером')
  }
  let data = null
  try {
    data = await res.json()
  } catch {
    // тело пустое или не JSON
  }
  if (!res.ok) throw new Error(data?.error || `Ошибка сервера (${res.status})`)
  return data
}

export const getCategories = () => request('/api/categories')
export const createCategory = (c) => request('/api/categories', { method: 'POST', body: JSON.stringify(c) })

export function getTransactions(filters = {}) {
  const params = new URLSearchParams()
  for (const [k, v] of Object.entries(filters)) if (v) params.set(k, v)
  const qs = params.toString()
  return request('/api/transactions' + (qs ? '?' + qs : ''))
}
export const getTransaction = (id) => request(`/api/transactions/${id}`)
export const createTransaction = (t) => request('/api/transactions', { method: 'POST', body: JSON.stringify(t) })
export const updateTransaction = (id, t) =>
  request(`/api/transactions/${id}`, { method: 'PUT', body: JSON.stringify(t) })
export const deleteTransaction = (id) => request(`/api/transactions/${id}`, { method: 'DELETE' })

export const money = (n) =>
  Number(n).toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
