// Все запросы к серверу. Ошибки сервера (400/404/500) превращаются в Error с понятным текстом.
const BASE_URL = 'http://localhost:3001'

async function request(path, options = {}) {
  let res
  try {
    res = await fetch(BASE_URL + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Нет связи с сервером. Запущен ли он на порту 3001?')
  }
  let data = null
  try {
    data = await res.json()
  } catch {
    // пустое или не-JSON тело
  }
  if (!res.ok) {
    throw new Error(data?.error || `Ошибка сервера (${res.status})`)
  }
  return data
}

export const getCategories = () => request('/categories')

export const createCategory = (category) =>
  request('/categories', { method: 'POST', body: JSON.stringify(category) })

/** @param {{type?: string, category_id?: string, from?: string, to?: string}} filters */
export function getTransactions(filters = {}) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value)
  }
  const qs = params.toString()
  return request('/transactions' + (qs ? '?' + qs : ''))
}

export const createTransaction = (tx) =>
  request('/transactions', { method: 'POST', body: JSON.stringify(tx) })

export const updateTransaction = (id, tx) =>
  request(`/transactions/${id}`, { method: 'PUT', body: JSON.stringify(tx) })

export const deleteTransaction = (id) => request(`/transactions/${id}`, { method: 'DELETE' })
