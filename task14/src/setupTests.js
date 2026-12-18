import '@testing-library/jest-dom/vitest'
import { webcrypto } from 'node:crypto'
import { afterEach } from 'vitest'

// crypto.randomUUID нужен App при добавлении задач; подстраховка, если окружение его не даёт
if (!globalThis.crypto?.randomUUID) {
  Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true })
}

// каждый тест начинает с чистого localStorage (App сохраняет туда задачи)
afterEach(() => {
  localStorage.clear()
})
