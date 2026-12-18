import { memo } from 'react'
import { getStats } from '../todoUtils'

/**
 * Счётчики задач.
 * @param {{ todos: {done: boolean}[] }} props
 */
function Stats({ todos }) {
  const { total, done, left } = getStats(todos)
  return (
    <p className="stats">
      Всего: {total} · Выполнено: {done} · Осталось: {left}
    </p>
  )
}

export default memo(Stats)
