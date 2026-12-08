import Database from 'better-sqlite3'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const dbPath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'database.sqlite')
const db = new Database(dbPath)
db.pragma('foreign_keys = ON')

// Таблицы создаются автоматически при первом запуске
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

// Стартовые категории, если таблица пустая
const { count } = db.prepare('SELECT COUNT(*) AS count FROM categories').get()
if (count === 0) {
  const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
  const seed = db.transaction(() => {
    insert.run('Еда', 'expense')
    insert.run('Транспорт', 'expense')
    insert.run('Зарплата', 'income')
  })
  seed()
}

export default db
