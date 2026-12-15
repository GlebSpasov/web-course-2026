/** @type {import('next').NextConfig} */
const nextConfig = {
  // better-sqlite3 — нативный модуль: не бандлим его, а подключаем как обычный пакет Node.js
  serverExternalPackages: ['better-sqlite3'],
}

export default nextConfig
