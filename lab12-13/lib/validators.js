// Серверная валидация (как в Express-версии из лабы 10–11)
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

export function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_RE.test(value)) return false
  const d = new Date(value + 'T00:00:00Z')
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}

export function parseId(value) {
  const n = Number(value)
  return Number.isInteger(n) && n > 0 ? n : null
}

/** Возвращает { error } или { value }. */
export function validateTransaction(body, db) {
  const { amount, category_id, date, comment } = body ?? {}

  const num = typeof amount === 'number' ? amount : Number(amount)
  if (amount === undefined || amount === null || amount === '' || !Number.isFinite(num) || num <= 0) {
    return { error: 'amount должен быть числом больше 0' }
  }
  const catId = parseId(category_id)
  if (catId === null) return { error: 'category_id обязателен и должен быть положительным целым числом' }
  if (!db.prepare('SELECT id FROM categories WHERE id = ?').get(catId)) {
    return { error: `Категория с id=${catId} не существует` }
  }
  if (!isValidDate(date)) return { error: 'date обязателен и должен быть в формате YYYY-MM-DD' }
  if (comment !== undefined && comment !== null && typeof comment !== 'string') {
    return { error: 'comment должен быть строкой' }
  }
  return { value: { amount: num, category_id: catId, date, comment: comment ?? '' } }
}

/** Безопасно читает JSON из тела запроса: при ошибке возвращает null. */
export async function readJson(request) {
  try {
    return await request.json()
  } catch {
    return null
  }
}
