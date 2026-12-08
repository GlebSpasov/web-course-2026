# Zen-Money — client

Чистый HTML + ES-модули (`js/api.js`, `js/ui.js`, `js/main.js`), сборка не нужна.

## Запуск
1. Сначала запустите сервер (`../server`, `npm start`, порт 3001).
2. Откройте `index.html` через Live Server (VS Code) или выполните `npx serve .` в этой папке.
   (ES-модули не работают с `file://`, нужен http-сервер.)

localStorage хранит только фильтр и тему; данные — только на сервере (SQLite).
