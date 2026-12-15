'use client'

import { useEffect, useMemo, useState } from 'react'
import { getCategories, getTransactions, money } from '@/lib/api'
import Filters from '@/components/Filters'
import TransactionList from '@/components/TransactionList'
import Message from '@/components/Message'

const EMPTY_FILTERS = { type: '', category_id: '', from: '', to: '' }

// Главная: список операций + сводка. Клиентский компонент (состояние, useEffect, события).
export default function HomePage() {
  const [categories, setCategories] = useState([])
  const [transactions, setTransactions] = useState([])
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCategories().then(setCategories).catch((e) => setError(e.message))
  }, [])

  // при каждой смене фильтров — новый запрос к /api/transactions?...; фильтрует SQL на сервере
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getTransactions(filters)
      .then((data) => { if (!cancelled) { setTransactions(data); setError('') } })
      .catch((e) => { if (!cancelled) setError(e.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [filters])

  const { income, expense } = useMemo(() => {
    let inc = 0, exp = 0
    for (const t of transactions) {
      if (t.type === 'income') inc += t.amount
      else exp += t.amount
    }
    return { income: inc, expense: exp }
  }, [transactions])

  return (
    <>
      <section className="summary" aria-label="Сводка">
        <div className="card income">Доходы <strong>{money(income)}</strong></div>
        <div className="card expense">Расходы <strong>{money(expense)}</strong></div>
        <div className="card">Баланс <strong>{money(income - expense)}</strong></div>
      </section>
      <Filters filters={filters} categories={categories} onChange={setFilters} />
      <Message text={error} />
      <div className="panel">
        <h2>Операции</h2>
        {loading ? <p className="empty">Загрузка…</p> : <TransactionList transactions={transactions} />}
      </div>
    </>
  )
}
