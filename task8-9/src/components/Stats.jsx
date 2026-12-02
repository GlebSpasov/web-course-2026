/**
 * Счётчики задач.
 * @param {{ todos: {done: boolean}[] }} props
 */
export default function Stats({ todos }) {
  const doneCount = todos.filter((t) => t.done).length
  return (
    <p className="stats">
      Всего: {todos.length} · Выполнено: {doneCount} · Осталось: {todos.length - doneCount}
    </p>
  )
}
