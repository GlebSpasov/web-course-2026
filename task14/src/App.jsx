import { useState, useEffect, useMemo, useCallback } from 'react'
import TodoForm from './components/TodoForm'
import Filters from './components/Filters'
import SortSelect from './components/SortSelect'
import Stats from './components/Stats'
import TodoList from './components/TodoList'
import { getVisibleTodos } from './todoUtils'
import './App.css'

const STORAGE_KEY = 'todos-v1'

/** Восстановление задач из localStorage (вызывается один раз при создании стейта). */
function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('newest')
  const [loading, setLoading] = useState(false)

  // useEffect по назначению: синхронизация с внешней системой (localStorage)
  // при каждом изменении списка задач.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  // Обработчики мемоизированы и используют функциональный setState,
  // поэтому их ссылки не меняются между рендерами (нужно для React.memo).
  const handleAdd = useCallback((text, done) => {
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done, createdAt: Date.now() },
    ])
  }, [])

  const handleToggle = useCallback((id) => {
    // map сохраняет ссылки на неизменённые задачи -> их TodoItem не перерисуется
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }, [])

  const handleDelete = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }, [])

  // Загрузка задач с jsonplaceholder (опциональный пункт 5)
  const handleImport = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      const now = Date.now()
      const imported = data.map((t, i) => ({
        id: `jp-${t.id}`,
        text: t.title,
        done: t.completed,
        createdAt: now - (data.length - i),
      }))
      // не дублируем уже импортированные
      setTodos((prev) => {
        const ids = new Set(prev.map((t) => t.id))
        return [...prev, ...imported.filter((t) => !ids.has(t.id))]
      })
    } catch (e) {
      alert('Не удалось загрузить задачи: ' + e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  // Фильтрация + сортировка пересчитываются только при изменении зависимостей.
  // [...items].sort — копия, исходный массив todos не мутируется.
  const visibleTodos = useMemo(
    () => getVisibleTodos(todos, filter, sort),
    [todos, filter, sort]
  )

  return (
    <div className="app">
      <h1>Todo-list</h1>
      <TodoForm onAdd={handleAdd} />
      <div className="toolbar">
        <Filters current={filter} onChange={setFilter} />
        <SortSelect current={sort} onChange={setSort} />
      </div>
      <Stats todos={todos} />
      <button onClick={handleImport} disabled={loading}>
        {loading ? 'Загрузка…' : 'Загрузить с jsonplaceholder'}
      </button>
      <TodoList todos={visibleTodos} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  )
}
