import * as api from './api.js'
import { showMessage, renderCategoryOptions, renderSummary, renderTransactions, setFormMode } from './ui.js'

const $ = (id) => document.getElementById(id)
const SETTINGS_KEY = 'zen-settings'

let categories = []
let transactions = []
let editingId = null

// ---- localStorage: только настройки интерфейса (фильтры, тема) ----
function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}
  } catch {
    return {}
  }
}
function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ filters: getFilters(), theme: document.documentElement.dataset.theme || 'light' }))
}

function getFilters() {
  return {
    type: $('flt-type').value,
    category_id: $('flt-category').value,
    from: $('flt-from').value,
    to: $('flt-to').value,
  }
}

// ---- загрузка данных ----
async function loadTransactions() {
  try {
    // фильтры уходят в query-параметры, фильтрует сервер (SQL WHERE)
    transactions = await api.getTransactions(getFilters())
    renderTransactions(transactions)
    renderSummary(transactions)
  } catch (e) {
    showMessage(e.message)
  }
}

async function loadCategories() {
  categories = await api.getCategories()
  renderCategoryOptions(categories, $('f-type').value)
}

// ---- валидация формы (UX; сервер проверяет всё равно) ----
function validateForm() {
  let ok = true
  const mark = (id, bad) => {
    $(id).classList.toggle('invalid', bad)
    if (bad) ok = false
  }
  mark('f-amount', !(Number($('f-amount').value) > 0))
  mark('f-category', !$('f-category').value)
  mark('f-date', !$('f-date').value)
  return ok
}

function resetForm() {
  editingId = null
  $('tx-form').reset()
  $('f-date').value = new Date().toISOString().slice(0, 10)
  renderCategoryOptions(categories, $('f-type').value)
  setFormMode(null)
}

// ---- обработчики ----
$('f-type').addEventListener('change', () => renderCategoryOptions(categories, $('f-type').value))

$('tx-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  if (!validateForm()) return showMessage('Заполните сумму (больше 0), категорию и дату')
  const body = {
    amount: Number($('f-amount').value),
    category_id: Number($('f-category').value),
    date: $('f-date').value,
    comment: $('f-comment').value.trim(),
  }
  try {
    if (editingId === null) await api.createTransaction(body)
    else await api.updateTransaction(editingId, body)
    showMessage(editingId === null ? 'Операция добавлена' : 'Операция сохранена', 'ok')
    resetForm()
    await loadTransactions()
  } catch (err) {
    showMessage(err.message)
  }
})

$('f-cancel').addEventListener('click', resetForm)

$('tx-list').addEventListener('click', async (e) => {
  const action = e.target.dataset.action
  if (!action) return
  const id = Number(e.target.closest('li').dataset.id)
  if (action === 'delete') {
    if (!confirm('Удалить операцию?')) return
    try {
      await api.deleteTransaction(id)
      showMessage('Операция удалена', 'ok')
      await loadTransactions()
    } catch (err) {
      showMessage(err.message)
    }
  } else if (action === 'edit') {
    const tx = transactions.find((t) => t.id === id)
    if (!tx) return
    editingId = id
    $('f-type').value = tx.type
    renderCategoryOptions(categories, tx.type)
    $('f-category').value = String(tx.category_id)
    $('f-amount').value = tx.amount
    $('f-date').value = tx.date
    $('f-comment').value = tx.comment || ''
    setFormMode(tx)
    $('tx-form').scrollIntoView({ behavior: 'smooth' })
  }
})

$('cat-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  const name = $('c-name').value.trim()
  if (!name) return showMessage('Введите название категории')
  try {
    await api.createCategory({ name, type: $('c-type').value })
    $('c-name').value = ''
    await loadCategories()
    showMessage('Категория создана', 'ok')
  } catch (err) {
    showMessage(err.message)
  }
})

for (const id of ['flt-type', 'flt-category', 'flt-from', 'flt-to']) {
  $(id).addEventListener('change', () => {
    saveSettings()
    loadTransactions()
  })
}
$('flt-reset').addEventListener('click', () => {
  $('filters').reset()
  saveSettings()
  loadTransactions()
})

$('theme-toggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  saveSettings()
})

// ---- старт ----
async function init() {
  const settings = loadSettings()
  if (settings.theme) document.documentElement.dataset.theme = settings.theme
  $('f-date').value = new Date().toISOString().slice(0, 10)
  try {
    await loadCategories()
  } catch (e) {
    showMessage(e.message)
  }
  // восстановить последний фильтр (после загрузки категорий)
  const f = settings.filters || {}
  $('flt-type').value = f.type || ''
  if (f.category_id && [...$('flt-category').options].some((o) => o.value === f.category_id)) {
    $('flt-category').value = f.category_id
  }
  $('flt-from').value = f.from || ''
  $('flt-to').value = f.to || ''
  await loadTransactions()
}
init()
