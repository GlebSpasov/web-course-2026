import Link from 'next/link'
import { money } from '@/lib/api'

/**
 * Список операций; доходы — зелёным, расходы — красным. Каждая операция — ссылка на страницу деталей.
 * @param {{ transactions: object[] }} props
 */
export default function TransactionList({ transactions }) {
  if (transactions.length === 0) return <p className="empty">Операций нет</p>
  return (
    <ul className="tx-list">
      {transactions.map((t) => (
        <li key={t.id} className={`tx ${t.type}`}>
          <Link href={`/transaction/${t.id}`}>
            <div>{t.category_name}</div>
            <div className="meta">{t.date}{t.comment ? ' · ' + t.comment : ''}</div>
          </Link>
          <div className="amount">{t.type === 'income' ? '+' : '−'}{money(t.amount)}</div>
        </li>
      ))}
    </ul>
  )
}
