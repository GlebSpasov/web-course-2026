import { describe, it, expect } from 'vitest'
import { getVisibleTodos, getStats } from './todoUtils'
import { FILTERS } from './filters'
import { SORTS } from './sorts'

const make = (id, text, done, createdAt) => ({ id, text, done, createdAt })

const todos = [
  make(1, 'Банан', false, 100),
  make(2, 'Арбуз', true, 200),
  make(3, 'Яблоко', false, 300),
  make(4, 'Вишня', true, 400),
]

describe('getVisibleTodos — фильтрация', () => {
  it('обычный случай: фильтр "active" оставляет только невыполненные', () => {
    const result = getVisibleTodos(todos, 'active', 'oldest')
    expect(result.map((t) => t.id)).toEqual([1, 3])
  })

  it('обычный случай: фильтр "done" оставляет только выполненные', () => {
    const result = getVisibleTodos(todos, 'done', 'oldest')
    expect(result.map((t) => t.id)).toEqual([2, 4])
  })

  it('краевой случай: пустой список даёт пустой результат', () => {
    expect(getVisibleTodos([], 'all', 'az')).toEqual([])
  })

  it('нет совпадений: среди невыполненных нет ни одной выполненной', () => {
    const onlyActive = [make(1, 'a', false, 1), make(2, 'b', false, 2)]
    expect(getVisibleTodos(onlyActive, 'done')).toEqual([])
  })
})

describe('getVisibleTodos — сортировка', () => {
  it('"А → Я" сортирует по алфавиту с учётом русских букв', () => {
    const result = getVisibleTodos(todos, 'all', 'az')
    expect(result.map((t) => t.text)).toEqual(['Арбуз', 'Банан', 'Вишня', 'Яблоко'])
  })

  it('"Я → А" — обратный порядок', () => {
    const result = getVisibleTodos(todos, 'all', 'za')
    expect(result.map((t) => t.text)).toEqual(['Яблоко', 'Вишня', 'Банан', 'Арбуз'])
  })

  it('"Сначала новые" / "Сначала старые" сортируют по createdAt', () => {
    expect(getVisibleTodos(todos, 'all', 'newest').map((t) => t.id)).toEqual([4, 3, 2, 1])
    expect(getVisibleTodos(todos, 'all', 'oldest').map((t) => t.id)).toEqual([1, 2, 3, 4])
  })

  it('не мутирует исходный массив', () => {
    const original = [...todos]
    getVisibleTodos(todos, 'all', 'za')
    expect(todos).toEqual(original)
  })

  it('фильтр и сортировка работают вместе', () => {
    const result = getVisibleTodos(todos, 'done', 'za')
    expect(result.map((t) => t.text)).toEqual(['Вишня', 'Арбуз'])
  })
})

describe('getVisibleTodos — некорректные данные', () => {
  it('неизвестные ключи фильтра и сортировки заменяются значениями по умолчанию', () => {
    const result = getVisibleTodos(todos, 'несуществующий', 'тоже-нет')
    expect(result).toHaveLength(4)
    expect(result.map((t) => t.id)).toEqual([4, 3, 2, 1]) // "newest"
  })

  it('если передан не массив — бросает TypeError', () => {
    expect(() => getVisibleTodos(null)).toThrow(TypeError)
    expect(() => getVisibleTodos('строка')).toThrow('массивом')
  })
})

describe('getStats', () => {
  it('считает всего, выполненные и оставшиеся', () => {
    expect(getStats(todos)).toEqual({ total: 4, done: 2, left: 2 })
  })

  it('для пустого списка все счётчики равны нулю', () => {
    expect(getStats([])).toEqual({ total: 0, done: 0, left: 0 })
  })
})

describe('конфигурации FILTERS и SORTS', () => {
  it('содержат ожидаемые ключи (расширяемость: новый ключ = новая запись)', () => {
    expect(Object.keys(FILTERS)).toEqual(['all', 'active', 'done'])
    expect(Object.keys(SORTS)).toEqual(expect.arrayContaining(['newest', 'oldest', 'az', 'za']))
  })
})
