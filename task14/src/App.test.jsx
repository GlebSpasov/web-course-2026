import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

async function addTodo(user, text, done = false) {
  await user.type(screen.getByPlaceholderText('Новая задача'), text)
  if (done) await user.selectOptions(screen.getAllByRole('combobox')[0], 'done')
  await user.click(screen.getByRole('button', { name: 'Добавить' }))
}

describe('App (интеграция)', () => {
  it('добавленная задача появляется в списке, счётчики обновляются', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getByText('Задач нет')).toBeInTheDocument()

    await addTodo(user, 'Купить хлеб')

    expect(screen.getByText('Купить хлеб')).toBeInTheDocument()
    expect(screen.getByText(/Всего: 1/)).toBeInTheDocument()
  })

  it('фильтр "Выполненные" скрывает невыполненные задачи', async () => {
    const user = userEvent.setup()
    render(<App />)
    await addTodo(user, 'Сделать лабу', true)
    await addTodo(user, 'Поспать', false)

    await user.click(screen.getByRole('button', { name: 'Выполненные' }))

    expect(screen.getByText('Сделать лабу')).toBeInTheDocument()
    expect(screen.queryByText('Поспать')).not.toBeInTheDocument()
  })

  it('удаление убирает задачу из списка', async () => {
    const user = userEvent.setup()
    render(<App />)
    await addTodo(user, 'Временная задача')

    await user.click(screen.getByRole('button', { name: 'Удалить' }))

    expect(screen.queryByText('Временная задача')).not.toBeInTheDocument()
  })

  it('задачи сохраняются в localStorage', async () => {
    const user = userEvent.setup()
    render(<App />)
    await addTodo(user, 'Не потерять')

    const saved = JSON.parse(localStorage.getItem('todos-v1'))
    expect(saved).toHaveLength(1)
    expect(saved[0].text).toBe('Не потерять')
  })
})
