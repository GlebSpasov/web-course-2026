import { NextResponse } from 'next/server'
import db from '@/lib/db'
import { SELECT_JOINED } from '@/lib/queries'
import { isValidDate, parseId, readJson, validateTransaction } from '@/lib/validators'

export const dynamic = 'force-dynamic'

const bad = (error) => NextResponse.json({ error }, { status: 400 })

// GET /api/transactions?category_id=&type=&from=&to=  — фильтрация в SQL (WHERE)
export async function GET(request) {
  try {
    const sp = request.nextUrl.searchParams        // searchParams из URL
    const category_id = sp.get('category_id')
    const type = sp.get('type')
    const from = sp.get('from')
    const to = sp.get('to')
    const where = []
    const params = []

    if (category_id) {
      const id = parseId(category_id)
      if (id === null) return bad('category_id должен быть положительным целым')
      where.push('t.category_id = ?'); params.push(id)
    }
    if (type) {
      if (type !== 'income' && type !== 'expense') return bad("type должен быть 'income' или 'expense'")
      where.push('c.type = ?'); params.push(type)
    }
    if (from) {
      if (!isValidDate(from)) return bad('from должен быть в формате YYYY-MM-DD')
      where.push('t.date >= ?'); params.push(from)
    }
    if (to) {
      if (!isValidDate(to)) return bad('to должен быть в формате YYYY-MM-DD')
      where.push('t.date <= ?'); params.push(to)
    }

    const sql = SELECT_JOINED + (where.length ? ' WHERE ' + where.join(' AND ') : '') + ' ORDER BY t.date DESC, t.id DESC'
    return NextResponse.json(db.prepare(sql).all(...params))
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось получить операции: ' + e.message }, { status: 500 })
  }
}

// POST /api/transactions
export async function POST(request) {
  try {
    const body = await readJson(request)
    if (body === null) return bad('Некорректный JSON в теле запроса')
    const { error, value } = validateTransaction(body, db)
    if (error) return bad(error)

    const info = db
      .prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
      .run(value.amount, value.category_id, value.date, value.comment)
    const created = db.prepare(SELECT_JOINED + ' WHERE t.id = ?').get(Number(info.lastInsertRowid))
    return NextResponse.json(created, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось создать операцию: ' + e.message }, { status: 500 })
  }
}
