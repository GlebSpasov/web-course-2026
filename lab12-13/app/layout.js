import './globals.css'
import Nav from '@/components/Nav'

export const metadata = {
  title: 'Zen-Money',
  description: 'Учёт доходов и расходов на Next.js',
}

// Серверный компонент: общий каркас всех страниц
export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Nav />
        <main className="container">{children}</main>
      </body>
    </html>
  )
}
