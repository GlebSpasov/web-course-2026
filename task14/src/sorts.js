/**
 * Конфигурация сортировок. Новая сортировка = одна запись (label + compare).
 * compare — обычный компаратор для Array.prototype.sort.
 * @type {Record<string, {label: string, compare: (a: object, b: object) => number}>}
 */
export const SORTS = {
  newest: { label: 'Сначала новые', compare: (a, b) => b.createdAt - a.createdAt },
  oldest: { label: 'Сначала старые', compare: (a, b) => a.createdAt - b.createdAt },
  az: { label: 'А → Я', compare: (a, b) => a.text.localeCompare(b.text, 'ru') },
  za: { label: 'Я → А', compare: (a, b) => b.text.localeCompare(a.text, 'ru') },
  // пример: невыполненные сверху
  // undoneFirst: { label: 'Сначала невыполненные', compare: (a, b) => a.done - b.done },
};
