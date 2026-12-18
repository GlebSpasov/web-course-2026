import { memo } from 'react'
import TodoItem from './TodoItem'

/**
 * Список задач.
 * @param {{ todos: {id: number, text: string, done: boolean}[],
 *           onToggle: (id: number) => void,
 *           onDelete: (id: number) => void }} props
 */
function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) return <p className="empty">Задач нет</p>
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default memo(TodoList)
