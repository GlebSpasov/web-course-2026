import { NextResponse } from 'next/server'
import db from '@/lib/db'
import { readJson } from '@/lib/validators'

export const dynamic = 'force-dynamic'

// GET /api/categories
export async function GET() {
  try {
    const rows = db.prepare('SELECT id, name, type FROM categories ORDER BY type, name').all()
    return NextResponse.json(rows)
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось получить категории: ' + e.message }, { status: 500 })
  }
}

// POST /api/categories
export async function POST(request) {
  try {
    const body = await readJson(request)
    if (body === null) return NextResponse.json({ error: 'Некорректный JSON в теле запроса' }, { status: 400 })

    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const type = body.type
    if (!name) return NextResponse.json({ error: 'name обязателен' }, { status: 400 })
    if (name.length > 50) return NextResponse.json({ error: 'name не длиннее 50 символов' }, { status: 400 })
    if (type !== 'income' && type !== 'expense') {
      return NextResponse.json({ error: "type должен быть 'income' или 'expense'" }, { status: 400 })
    }
    if (db.prepare('SELECT id FROM categories WHERE name = ? AND type = ?').get(name, type)) {
      return NextResponse.json({ error: 'Такая категория уже существует' }, { status: 409 })
    }
    const info = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name, type)
    return NextResponse.json({ id: Number(info.lastInsertRowid), name, type }, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось создать категорию: ' + e.message }, { status: 500 })
  }
}

