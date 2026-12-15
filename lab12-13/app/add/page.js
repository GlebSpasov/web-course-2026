'use client'

import { useRouter } from 'next/navigation'
import { createTransaction } from '@/lib/api'
import TransactionForm from '@/components/TransactionForm'

// Страница добавления операции
export default function AddPage() {
  const router = useRouter()

  async function handleSubmit(body) {
    await createTransaction(body)   // при ошибке сервера форма покажет сообщение
    router.push('/')
  }

  return (
    <>
      <h1>Новая операция</h1>
      <TransactionForm submitLabel="Добавить" onSubmit={handleSubmit} />
    </>
  )
}
