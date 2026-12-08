import { Router } from 'express'
import db from '../db.js'

const router = Router()

// GET /categories — все категории
router.get('/', (req, res) => {
  try {
    const rows = db.prepare('SELECT id, name, type FROM categories ORDER BY type, name').all()
    res.json(rows)
  } catch (e) {
    res.status(500).json({ error: 'Не удалось получить категории: ' + e.message })
  }
})

// POST /categories — создать категорию
router.post('/', (req, res) => {
  try {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : ''
    const type = req.body?.type
    if (!name) return res.status(400).json({ error: 'name обязателен' })
    if (name.length > 50) return res.status(400).json({ error: 'name не длиннее 50 символов' })
    if (type !== 'income' && type !== 'expense') {
      return res.status(400).json({ error: "type должен быть 'income' или 'expense'" })
    }
    const exists = db.prepare('SELECT id FROM categories WHERE name = ? AND type = ?').get(name, type)
    if (exists) return res.status(409).json({ error: 'Такая категория уже существует' })

    const info = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name, type)
    res.status(201).json({ id: Number(info.lastInsertRowid), name, type })
  } catch (e) {
    res.status(500).json({ error: 'Не удалось создать категорию: ' + e.message })
  }
})

export default router
