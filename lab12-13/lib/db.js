import Database from 'better-sqlite3'
import fs from 'node:fs'
import path from 'node:path'

// Единое подключение к БД для всех route handlers.
// На Vercel файловая система read-only, кроме /tmp, поэтому там база лежит в /tmp
// (и может пересоздаваться — см. README). Локально — в папке data/.
function getDbPath() {
  if (process.env.VERCEL) return '/tmp/database.sqlite'
  const dir = path.join(process.cwd(), 'data')
  fs.mkdirSync(dir, { recursive: true })
  return path.join(dir, 'database.sqlite')
}

function createDb() {
  const db = new Database(getDbPath())
  db.pragma('foreign_keys = ON')

  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      category_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      comment TEXT,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `)

  const { count } = db.prepare('SELECT COUNT(*) AS count FROM categories').get()
  if (count === 0) {
    const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
    db.transaction(() => {
      insert.run('Еда', 'expense')
      insert.run('Транспорт', 'expense')
      insert.run('Зарплата', 'income')
    })()
  }
  return db
}

// В dev-режиме модули перезагружаются, поэтому храним соединение в globalThis,
// чтобы не открывать базу заново при каждом изменении файла.
const db = globalThis.__zenDb ?? createDb()
if (process.env.NODE_ENV !== 'production') globalThis.__zenDb = db

export default db
