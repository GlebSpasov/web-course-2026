#!/usr/bin/env bash
# Проверка всех роутов. Запуск: сервер запущен -> bash test-api.sh
# Вывод приложите в README (раздел «Проверка API»).
B=http://localhost:3001
echo "--- GET /categories";           curl -s $B/categories; echo
echo "--- POST /categories";          curl -s -X POST $B/categories -H 'Content-Type: application/json' -d '{"name":"Кофе","type":"expense"}'; echo
echo "--- POST /transactions";        curl -s -X POST $B/transactions -H 'Content-Type: application/json' -d '{"amount":250,"category_id":1,"date":"2026-03-10","comment":"обед"}'; echo
echo "--- POST (ошибка 400)";         curl -s -w ' [%{http_code}]' -X POST $B/transactions -H 'Content-Type: application/json' -d '{"amount":-5,"category_id":1,"date":"2026-03-10"}'; echo
echo "--- GET /transactions";         curl -s "$B/transactions"; echo
echo "--- GET фильтр";                curl -s "$B/transactions?type=expense&from=2026-01-01&to=2026-12-31"; echo
echo "--- PUT /transactions/1";       curl -s -X PUT $B/transactions/1 -H 'Content-Type: application/json' -d '{"amount":300,"category_id":1,"date":"2026-03-11","comment":"обновлено"}'; echo
echo "--- DELETE /transactions/1";    curl -s -w ' [%{http_code}]' -X DELETE $B/transactions/1; echo
echo "--- DELETE /transactions/999";  curl -s -w ' [%{http_code}]' -X DELETE $B/transactions/999; echo
