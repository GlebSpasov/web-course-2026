import { memo } from 'react'
import { FILTERS } from '../filters'

/**
 * Кнопки фильтров, строятся из конфигурации FILTERS.
 * @param {{ current: string, onChange: (key: string) => void }} props
 */
function Filters({ current, onChange }) {
  return (
    <div className="filters">
      {Object.entries(FILTERS).map(([key, { label }]) => (
        <button
          key={key}
          className={key === current ? 'active' : ''}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default memo(Filters)
