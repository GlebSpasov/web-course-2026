'use client'

import { useEffect, useState } from 'react'
import { getCategories, createCategory } from '@/lib/api'
import Message from './Message'

const today = () => new Date().toISOString().slice(0, 10)

/**
 * Форма операции (и для добавления, и для редактирования).
 * @param {{ initial?: object, submitLabel: string, onSubmit: (body: object) => Promise<void>, onCancel?: () => void }} props
 */
export default function TransactionForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [categories, setCategories] = useState([])
  const [type, setType] = useState(initial?.type ?? 'expense')
  const [categoryId, setCategoryId] = useState(initial ? String(initial.category_id) : '')
  const [amount, setAmount] = useState(initial ? String(initial.amount) : '')
  const [date, setDate] = useState(initial?.date ?? today())
  const [comment, setComment] = useState(initial?.comment ?? '')
  const [newCat, setNewCat] = useState('')
  const [invalid, setInvalid] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    getCategories().then(setCategories).catch((e) => setError(e.message))
  }, [])

  const options = categories.filter((c) => c.type === type)

  // если выбранная категория не подходит под тип — сбрасываем
  useEffect(() => {
    if (categoryId && !options.some((c) => String(c.id) === categoryId)) setCategoryId('')
  }, [type, categories]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const bad = {
      amount: !(Number(amount) > 0),
      category: !categoryId,
      date: !date,
    }
    setInvalid(bad)
    if (bad.amount || bad.category || bad.date) {
      return setError('Заполните сумму (больше 0), категорию и дату')
    }
    setBusy(true)
    try {
      await onSubmit({ amount: Number(amount), category_id: Number(categoryId), date, comment: comment.trim() })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function handleAddCategory() {
    const name = newCat.trim()
    if (!name) return setError('Введите название категории')
    try {
      const created = await createCategory({ name, type })
      setCategories((prev) => [...prev, created])
      setCategoryId(String(created.id))
      setNewCat('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <div className="grid-form">
        <label>Сумма
          <input type="number" step="0.01" min="0.01" value={amount}
                 className={invalid.amount ? 'invalid' : ''} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label>Тип
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="expense">Расход</option>
            <option value="income">Доход</option>
          </select>
        </label>
        <label>Категория
          <select value={categoryId} className={invalid.category ? 'invalid' : ''}
                  onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">— выберите —</option>
            {options.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Дата
          <input type="date" value={date} className={invalid.date ? 'invalid' : ''}
                 onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="wide">Комментарий
          <input type="text" maxLength={200} value={comment} onChange={(e) => setComment(e.target.value)} />
        </label>
        <div className="wide row">
          <input type="text" placeholder="Новая категория выбранного типа" maxLength={50}
                 value={newCat} onChange={(e) => setNewCat(e.target.value)} />
          <button type="button" className="secondary" onClick={handleAddCategory}>Создать категорию</button>
        </div>
      </div>
      <Message text={error} />
      <div className="row" style={{ marginTop: 12 }}>
        <button type="submit" disabled={busy}>{busy ? 'Сохранение…' : submitLabel}</button>
        {onCancel && <button type="button" className="secondary" onClick={onCancel}>Отмена</button>}
      </div>
    </form>
  )
}
