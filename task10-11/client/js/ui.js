// Отрисовка. Текст вставляется через textContent — защита от XSS.
const $ = (id) => document.getElementById(id)

const money = (n) =>
  n.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

let messageTimer
export function showMessage(text, kind = 'error') {
  const el = $('message')
  el.textContent = text
  el.className = `message ${kind}`
  el.hidden = false
  clearTimeout(messageTimer)
  messageTimer = setTimeout(() => (el.hidden = true), 5000)
}

function fillSelect(select, categories, { placeholder } = {}) {
  const prev = select.value
  select.replaceChildren()
  if (placeholder) select.append(new Option(placeholder, ''))
  for (const c of categories) select.append(new Option(c.name, String(c.id)))
  if ([...select.options].some((o) => o.value === prev)) select.value = prev
}

/** Форма: категории выбранного типа. Фильтр: все категории. */
export function renderCategoryOptions(categories, formType) {
  fillSelect($('f-category'), categories.filter((c) => c.type === formType))
  fillSelect($('flt-category'), categories, { placeholder: 'Все категории' })
}

export function renderSummary(transactions) {
  let income = 0
  let expense = 0
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount
    else expense += t.amount
  }
  $('sum-income').textContent = money(income)
  $('sum-expense').textContent = money(expense)
  $('sum-balance').textContent = money(income - expense)
}

export function renderTransactions(transactions) {
  const list = $('tx-list')
  list.replaceChildren()
  if (transactions.length === 0) {
    const li = document.createElement('li')
    li.className = 'empty'
    li.textContent = 'Операций нет'
    list.append(li)
    return
  }
  for (const t of transactions) {
    const li = document.createElement('li')
    li.className = `tx ${t.type}`
    li.dataset.id = t.id

    const info = document.createElement('div')
    const title = document.createElement('div')
    title.textContent = t.category_name
    const meta = document.createElement('div')
    meta.className = 'meta'
    meta.textContent = t.date + (t.comment ? ' · ' + t.comment : '')
    info.append(title, meta)

    const amount = document.createElement('div')
    amount.className = 'amount'
    amount.textContent = (t.type === 'income' ? '+' : '−') + money(t.amount)

    const btns = document.createElement('div')
    btns.className = 'btns'
    const edit = document.createElement('button')
    edit.textContent = 'Изменить'
    edit.dataset.action = 'edit'
    const del = document.createElement('button')
    del.textContent = 'Удалить'
    del.dataset.action = 'delete'
    btns.append(edit, del)

    li.append(info, amount, btns)
    list.append(li)
  }
}

/** Перевод формы в режим редактирования / добавления. */
export function setFormMode(tx) {
  $('form-title').textContent = tx ? 'Редактирование операции' : 'Новая операция'
  $('f-submit').textContent = tx ? 'Сохранить' : 'Добавить'
  $('f-cancel').hidden = !tx
}
