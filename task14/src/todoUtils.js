import { FILTERS } from './filters'
import { SORTS } from './sorts'

/**
 * Возвращает отфильтрованный и отсортированный список. Исходный массив не изменяется.
 * Неизвестный ключ фильтра/сортировки заменяется значением по умолчанию.
 * @param {{id: string|number, text: string, done: boolean, createdAt: number}[]} todos
 * @param {string} [filterKey]
 * @param {string} [sortKey]
 */
export function getVisibleTodos(todos, filterKey = 'all', sortKey = 'newest') {
  if (!Array.isArray(todos)) throw new TypeError('todos должен быть массивом')
  const filter = FILTERS[filterKey] ?? FILTERS.all
  const sort = SORTS[sortKey] ?? SORTS.newest
  return [...todos.filter(filter.predicate)].sort(sort.compare)
}

/** Счётчики для компонента Stats. */
export function getStats(todos) {
  const total = todos.length
  const done = todos.filter((t) => t.done).length
  return { total, done, left: total - done }
}
