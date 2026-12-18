import { memo } from 'react'
import { SORTS } from '../sorts'

/**
 * Выпадающий список сортировок, строится из конфигурации SORTS.
 * @param {{ current: string, onChange: (key: string) => void }} props
 */
function SortSelect({ current, onChange }) {
  return (
    <select value={current} onChange={(e) => onChange(e.target.value)}>
      {Object.entries(SORTS).map(([key, { label }]) => (
        <option key={key} value={key}>{label}</option>
      ))}
    </select>
  )
}

export default memo(SortSelect)
