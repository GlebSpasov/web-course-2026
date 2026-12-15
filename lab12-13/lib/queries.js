// Общий SELECT с JOIN: операция + название и тип категории
export const SELECT_JOINED = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment,
         c.name AS category_name, c.type AS type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id
`
