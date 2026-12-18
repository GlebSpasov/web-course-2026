import { memo } from 'react'
/**
 * Одна задача. Своего состояния не хранит: всё приходит через props.
 * @param {{ todo: {id: number, text: string, done: boolean},
 *           onToggle: (id: number) => void,
 *           onDelete: (id: number) => void }} props
 */
function TodoItem({ todo, onToggle, onDelete }) {
  const { id, text, done } = todo
  return (
    <li className={done ? 'todo done' : 'todo'}>
      <label>
        <input type="checkbox" checked={done} onChange={() => onToggle(id)} />
        <span>{text}</span>
      </label>
      <button onClick={() => onDelete(id)} aria-label="Удалить">✕</button>
    </li>
  )
}

export default memo(TodoItem)
