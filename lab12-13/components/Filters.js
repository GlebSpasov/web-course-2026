'use client'

/**
 * Панель фильтров. Значения уходят в query-параметры запроса к API.
 * @param {{ filters: {type: string, category_id: string, from: string, to: string},
 *           categories: {id: number, name: string}[],
 *           onChange: (next: object) => void }} props
 */
export default function Filters({ filters, categories, onChange }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value })
  return (
    <div className="panel">
      <h2>Фильтры</h2>
      <div className="row">
        <select value={filters.type} onChange={set('type')}>
          <option value="">Все типы</option>
          <option value="income">Доходы</option>
          <option value="expense">Расходы</option>
        </select>
        <select value={filters.category_id} onChange={set('category_id')}>
          <option value="">Все категории</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <label>с <input type="date" value={filters.from} onChange={set('from')} /></label>
        <label>по <input type="date" value={filters.to} onChange={set('to')} /></label>
        <button type="button" className="secondary"
                onClick={() => onChange({ type: '', category_id: '', from: '', to: '' })}>Сбросить</button>
      </div>
    </div>
  )
}
