'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Навигация через next/link (клиентские переходы без перезагрузки страницы). */
export default function Nav() {
  const pathname = usePathname()
  return (
    <nav className="nav">
      <Link href="/" className="brand">Zen-Money</Link>
      <Link href="/" className={pathname === '/' ? 'active' : ''}>Операции</Link>
      <Link href="/add" className={pathname === '/add' ? 'active' : ''}>Добавить</Link>
    </nav>
  )
}
