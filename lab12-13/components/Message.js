/** Сообщение об ошибке/успехе. kind: 'error' | 'ok'. */
export default function Message({ text, kind = 'error' }) {
  if (!text) return null
  return <div className={`message ${kind}`} role="alert">{text}</div>
}
