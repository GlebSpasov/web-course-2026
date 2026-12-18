import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoItem from './TodoItem'

const todo = { id: 'abc-5', text: 'Выучить React', done: false, createdAt: 1 }

describe('TodoItem', () => {
  it('показывает текст задачи', () => {
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByText('Выучить React')).toBeInTheDocument()
  })

  it('клик на "Удалить" вызывает onDelete с id задачи', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={onDelete} />)

    await user.click(screen.getByRole('button', { name: 'Удалить' }))

    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledWith('abc-5')
  })

  it('клик на чекбокс вызывает onToggle с id задачи', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={vi.fn()} />)

    await user.click(screen.getByRole('checkbox'))

    expect(onToggle).toHaveBeenCalledWith('abc-5')
  })

  it('выполненная задача отмечена и получает класс "done"', () => {
    const { container } = render(<TodoItem todo={{ ...todo, done: true }} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(container.querySelector('li')).toHaveClass('done')
  })
})
