import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Filters from './Filters'

describe('Filters', () => {
  it('рисует кнопку для каждого фильтра из конфигурации', () => {
    render(<Filters current="all" onChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Все' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Невыполненные' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Выполненные' })).toBeInTheDocument()
  })

  it('клик по кнопке вызывает onChange с ключом фильтра', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Filters current="all" onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Выполненные' }))

    expect(onChange).toHaveBeenCalledWith('done')
  })

  it('текущий фильтр подсвечен классом "active"', () => {
    render(<Filters current="active" onChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Невыполненные' })).toHaveClass('active')
    expect(screen.getByRole('button', { name: 'Все' })).not.toHaveClass('active')
  })
})
