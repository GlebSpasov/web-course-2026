import { Router } from 'express'
import db from '../db.js'
import { isValidDate, parseId, validateTransaction } from '../validators.js'

const router = Router()

const SELECT_JOINED = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment,
         c.name AS category_name, c.type AS type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id
`

const getById = (id) => db.prepare(SELECT_JOINED + ' WHERE t.id = ?').get(id)

// GET /transactions?category_id=&type=&from=&to= — фильтрация в SQL (WHERE)
router.get('/', (req, res) => {
  try {
    const { category_id, type, from, to } = req.query
    const where = []
    const params = []

    if (category_id !== undefined && category_id !== '') {
      const id = parseId(category_id)
      if (id === null) return res.status(400).json({ error: 'category_id должен быть положительным целым' })
      where.push('t.category_id = ?')
      params.push(id)
    }
    if (type !== undefined && type !== '') {
      if (type !== 'income' && type !== 'expense') {
        return res.status(400).json({ error: "type должен быть 'income' или 'expense'" })
      }
      where.push('c.type = ?')
      params.push(type)
    }
    if (from !== undefined && from !== '') {
      if (!isValidDate(from)) return res.status(400).json({ error: 'from должен быть в формате YYYY-MM-DD' })
      where.push('t.date >= ?')
      params.push(from)
    }
    if (to !== undefined && to !== '') {
      if (!isValidDate(to)) return res.status(400).json({ error: 'to должен быть в формате YYYY-MM-DD' })
      where.push('t.date <= ?')
      params.push(to)
    }

    const sql =
      SELECT_JOINED + (where.length ? ' WHERE ' + where.join(' AND ') : '') + ' ORDER BY t.date DESC, t.id DESC'
    res.json(db.prepare(sql).all(...params))
  } catch (e) {
    res.status(500).json({ error: 'Не удалось получить операции: ' + e.message })
  }
})

// POST /transactions — создать операцию
router.post('/', (req, res) => {
  try {
    const { error, value } = validateTransaction(req.body, db)
    if (error) return res.status(400).json({ error })
    const info = db
      .prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
      .run(value.amount, value.category_id, value.date, value.comment)
    res.status(201).json(getById(Number(info.lastInsertRowid)))
  } catch (e) {
    res.status(500).json({ error: 'Не удалось создать операцию: ' + e.message })
  }
})

// PUT /transactions/:id — обновить операцию
router.put('/:id', (req, res) => {
  try {
    const id = parseId(req.params.id)
    if (id === null) return res.status(400).json({ error: 'Некорректный id' })
    if (!getById(id)) return res.status(404).json({ error: `Операция с id=${id} не найдена` })

    const { error, value } = validateTransaction(req.body, db)
    if (error) return res.status(400).json({ error })
    db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?').run(
      value.amount, value.category_id, value.date, value.comment, id
    )
    res.json(getById(id))
  } catch (e) {
    res.status(500).json({ error: 'Не удалось обновить операцию: ' + e.message })
  }
})

// DELETE /transactions/:id — удалить операцию
router.delete('/:id', (req, res) => {
  try {
    const id = parseId(req.params.id)
    if (id === null) return res.status(400).json({ error: 'Некорректный id' })
    const info = db.prepare('DELETE FROM transactions WHERE id = ?').run(id)
    if (info.changes === 0) return res.status(404).json({ error: `Операция с id=${id} не найдена` })
    res.json({ deleted: id })
  } catch (e) {
    res.status(500).json({ error: 'Не удалось удалить операцию: ' + e.message })
  }
})

export default router
