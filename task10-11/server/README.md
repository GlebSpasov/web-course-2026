# Zen-Money — server (Express + SQLite)

## Запуск
```bash
npm install
npm start        # http://localhost:3001
```
Файл базы `database.sqlite` создаётся автоматически при первом запуске: сервер сам создаёт таблицы и
добавляет стартовые категории («Еда», «Транспорт», «Зарплата»). В git файл не коммитится.

## Роуты
| Метод | Роут | Описание |
|---|---|---|
| GET | /categories | все категории |
| POST | /categories | создать категорию (`name`, `type`) |
| GET | /transactions | операции; фильтры `?category_id=&type=&from=&to=` (SQL `WHERE`) |
| POST | /transactions | создать (400 при невалидных данных) |
| PUT | /transactions/:id | обновить (404, если нет) |
| DELETE | /transactions/:id | удалить (404, если нет) |

## Проверка API
Запустить сервер, затем `bash test-api.sh` и вставить вывод сюда:

```
(вставьте лог или скриншот запросов GET / POST / PUT / DELETE)
```
