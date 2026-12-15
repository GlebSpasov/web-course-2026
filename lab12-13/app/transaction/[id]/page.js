'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { deleteTransaction, getTransaction, money, updateTransaction } from '@/lib/api'
import TransactionForm from '@/components/TransactionForm'
import Message from '@/components/Message'

// Динамический роут /transaction/[id]: id берётся из URL
export default function TransactionPage() {
  const { id } = useParams()
  const router = useRouter()
  const [tx, setTx] = useState(null)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    getTransaction(id).then(setTx).catch((e) => setError(e.message))   // GET /api/transactions/:id
  }, [id])

  async function handleUpdate(body) {
    setTx(await updateTransaction(id, body))
    setEditing(false)
  }

  async function handleDelete() {
    if (!confirm('Удалить операцию?')) return
    try {
      await deleteTransaction(id)
      router.push('/')
    } catch (e) {
      setError(e.message)
    }
  }

  if (error && !tx) {
    return (
      <>
        <Message text={error} />
        <Link href="/">← К списку</Link>
      </>
    )
  }
  if (!tx) return <p className="empty">Загрузка…</p>

  return (
    <>
      <h1>Операция №{tx.id}</h1>
      {editing ? (
        <TransactionForm initial={tx} submitLabel="Сохранить" onSubmit={handleUpdate}
                         onCancel={() => setEditing(false)} />
      ) : (
        <div className="panel">
          <dl className="details">
            <dt>Тип</dt><dd>{tx.type === 'income' ? 'Доход' : 'Расход'}</dd>
            <dt>Категория</dt><dd>{tx.category_name}</dd>
            <dt>Сумма</dt><dd>{money(tx.amount)}</dd>
            <dt>Дата</dt><dd>{tx.date}</dd>
            <dt>Комментарий</dt><dd>{tx.comment || '—'}</dd>
          </dl>
          <Message text={error} />
          <div className="row">
            <button onClick={() => setEditing(true)}>Изменить</button>
            <button className="danger" onClick={handleDelete}>Удалить</button>
            <Link href="/">← К списку</Link>
          </div>
        </div>
      )}
    </>
  )
}
