import { NextResponse } from 'next/server'
import db from '@/lib/db'
import { SELECT_JOINED } from '@/lib/queries'
import { parseId, readJson, validateTransaction } from '@/lib/validators'

export const dynamic = 'force-dynamic'

const getById = (id) => db.prepare(SELECT_JOINED + ' WHERE t.id = ?').get(id)
const err = (error, status) => NextResponse.json({ error }, { status })

// params в Next 15 — Promise, поэтому await
async function readId(context) {
  const { id } = await context.params
  return parseId(id)
}

// GET /api/transactions/:id
export async function GET(request, context) {
  try {
    const id = await readId(context)
    if (id === null) return err('Некорректный id', 400)
    const row = getById(id)
    if (!row) return err(`Операция с id=${id} не найдена`, 404)
    return NextResponse.json(row)
  } catch (e) {
    return err('Не удалось получить операцию: ' + e.message, 500)
  }
}

// PUT /api/transactions/:id
export async function PUT(request, context) {
  try {
    const id = await readId(context)
    if (id === null) return err('Некорректный id', 400)
    if (!getById(id)) return err(`Операция с id=${id} не найдена`, 404)

    const body = await readJson(request)
    if (body === null) return err('Некорректный JSON в теле запроса', 400)
    const { error, value } = validateTransaction(body, db)
    if (error) return err(error, 400)

    db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?').run(
      value.amount, value.category_id, value.date, value.comment, id
    )
    return NextResponse.json(getById(id))
  } catch (e) {
    return err('Не удалось обновить операцию: ' + e.message, 500)
  }
}

// DELETE /api/transactions/:id
export async function DELETE(request, context) {
  try {
    const id = await readId(context)
    if (id === null) return err('Некорректный id', 400)
    const info = db.prepare('DELETE FROM transactions WHERE id = ?').run(id)
    if (info.changes === 0) return err(`Операция с id=${id} не найдена`, 404)
    return NextResponse.json({ deleted: id })
  } catch (e) {
    return err('Не удалось удалить операцию: ' + e.message, 500)
  }
}

