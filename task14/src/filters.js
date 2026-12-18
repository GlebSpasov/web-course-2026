/**
 * Конфигурация фильтров. Чтобы добавить новый фильтр, достаточно добавить
 * сюда одну запись: Filters и App менять не нужно.
 * @type {Record<string, {label: string, predicate: (todo: {done: boolean, text: string}) => boolean}>}
 */
export const FILTERS = {
  all: { label: 'Все', predicate: () => true },
  active: { label: 'Невыполненные', predicate: (t) => !t.done },
  done: { label: 'Выполненные', predicate: (t) => t.done },
  // пример нового фильтра по просьбе заказчика:
  // long: { label: 'Длинные', predicate: (t) => t.text.length > 20 },
};
