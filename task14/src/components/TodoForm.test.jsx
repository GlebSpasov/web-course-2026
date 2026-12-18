import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoForm from './TodoForm'

describe('TodoForm', () => {
  it('рендерится: есть поле ввода и кнопка "Добавить"', () => {
    render(<TodoForm onAdd={vi.fn()} />)
    expect(screen.getByPlaceholderText('Новая задача')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument()
  })

  it('при вводе текста и клике вызывает onAdd с текстом и признаком выполнения, очищает поле', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} />)

    const input = screen.getByPlaceholderText('Новая задача')
    await user.type(input, 'Купить хлеб')
    await user.click(screen.getByRole('button', { name: 'Добавить' }))

    expect(onAdd).toHaveBeenCalledTimes(1)
    expect(onAdd).toHaveBeenCalledWith('Купить хлеб', false)
    expect(input).toHaveValue('')
  })

  it('передаёт done=true, если выбран тип "Выполненная"', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} />)

    await user.type(screen.getByPlaceholderText('Новая задача'), 'Уже сделано')
    await user.selectOptions(screen.getByRole('combobox'), 'done')
    await user.click(screen.getByRole('button', { name: 'Добавить' }))

    expect(onAdd).toHaveBeenCalledWith('Уже сделано', true)
  })

  it('не вызывает onAdd для пустого ввода и ввода из одних пробелов', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} />)

    await user.click(screen.getByRole('button', { name: 'Добавить' }))
    await user.type(screen.getByPlaceholderText('Новая задача'), '   ')
    await user.click(screen.getByRole('button', { name: 'Добавить' }))

    expect(onAdd).not.toHaveBeenCalled()
  })
})
