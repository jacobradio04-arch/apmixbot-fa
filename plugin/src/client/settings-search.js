import { createElement as h, useEffect, useId, useMemo, useRef, useState } from 'react'
import { CloseIcon, SearchIcon } from './icons.js'
import { reducedMotion } from './motion.js'
import { isMainOf } from './sources.js'
import { t } from './i18n.js'

// Only display names belong in the index. In particular, don't search rendered text:
// hints, drafts and expanded cards can contain paths, instructions or private keys.
export function settingsIndex({ pages, roster, actions, hasUsage, canSchedule }) {
  const labels = new Map(pages)
  const rows = pages.map(([page, title]) => ({ page, title, path: t('تنظیمات') }))
  const add = (page, title, keywords = '', section, options) => {
    if (!labels.has(page)) return
    const path = [labels.get(page), section].filter(Boolean).join(' › ')
    rows.push({ page, title, path, keywords, target: title, ...options })
  }
  add('general', 'پوسته', 'colors colours mono paper look scheme', 'ظاهر')
  add('general', 'رنگ تأکیدی', 'color colour badges unread brand marks', 'ظاهر')
  add('general', 'رنگ تأکیدی پوسته', 'reset restore default color', 'ظاهر')
  add('general', 'رنگ تأکیدی سفارشی', 'color colour picker', 'ظاهر')
  if (actions.setSurface) add('general', 'حالت ایجنت کلاسیک', 'switch interface', 'حالت')
  add('general', 'فضای کاری تیم', 'default working directory workdir folder files path', 'مکان‌ها')
  if (globalThis.apmixbotApp?.dataLocation) add('general', 'محل داده', 'storage move folder directory path', 'مکان‌ها')

  if (actions.providers && roster.providerSetup !== false) {
    add('models', 'فراهم‌کننده‌های مدل', 'manage change models')
    add('models', 'افزودن فراهم‌کننده', 'new custom connect model api')
    const field = (title, keywords) => add('models', title, keywords, 'افزودن فراهم‌کننده', { form: true })
    field('نقطهٔ اتصال', 'base url address server')
    field('پروتکل', 'api format')
    field('API key', 'provider token')
    field('شناسه‌های مدل', 'fetch list manual')
    field('نام فراهم‌کننده', 'label')
    field('Context window (tokens)', 'size limit length')
    for (const model of roster.models ?? []) {
      if (model.name && model.ref) add('models', model.name, '', model.providerName, { target: 'مدل', model: model.ref })
    }
  }

  const { bots, rooms } = roster
  add('bots', 'بات اصلی', 'primary first sidebar hand over role')
  if (bots.some(bot => !isMainOf(roster, bot.id))) add('bots', 'افزودن بات اصلی', 'promote permissions')
  add('bots', 'انیمیشن بات', 'motion quiet normal lively movement')
  add('bots', 'بات جدید', 'add create teammate')
  if (bots.length >= 2) add('groups', 'ایجاد گروه‌چت', 'new add room')
  for (const [page, people] of [['bots', bots], ['groups', rooms]]) {
    for (const person of people) {
      const { id, name } = person
      const group = page === 'groups'
      const main = !group && isMainOf(roster, id)
      const option = (title, keywords) => add(page, title, keywords, name, { id })
      add(page, name, 'profile', '', { id, target: 'پروفایل' })
      option('نام', 'rename profile')
      option('پوشهٔ کاری', 'workspace directory workdir files path')
      if (group) {
        option('اطلاع‌رسانی', 'shared instructions message')
        option('چه کسی پاسخ می‌دهد', 'everyone admin leads replies mentions')
        option('اعضا', 'admin invite add remove')
        if (roster.permissions?.options?.length) option('مجوزها', 'same for every member preset')
        option('حذف گروه', 'remove archive')
      } else {
        option('ویرایش آواتار بات', 'character photo image upload shape color')
        option('برچسب', 'role profile')
        option('مدل', 'choose thinking level reasoning')
        option('دستورالعمل‌ها', 'job system prompt what this bot does')
        if (roster.capabilities?.length) option('قابلیت‌ها', 'enable tools mcp skill pack')
        if (roster.memory !== false) option('حافظه', 'manage saved entries')
        if (actions.schedules) option('وظایف زمان‌بندی‌شده', 'automation reminders')
        option('بات اصلی', 'role promote')
        if (main && id !== roster.mainBotIds[0]) {
          add('bots', 'انتقال به ابتدا', 'primary main bot', name, { target: `first:${id}` })
          add('bots', 'حذف نقش بات اصلی', 'demote', name, { target: `demote:${id}` })
        }
        option('تکثیر', 'copy clone')
        if (!main) option('حذف بات', 'remove archive')
      }
      if (group || roster.mainBotId !== id) {
        option('سنجاق', 'sidebar unpin')
        if (!main) option('پنهان از نوار کناری', 'unhide show chat')
      }
    }
  }

  if (roster.apps?.available) {
    add('connectors', 'متصل شد', 'manage apps connectors')
    add('connectors', 'تأییدها', 'tools ask again permissions')
    add('connectors', 'افزودن اپ', 'connect catalog integrations')
    add('connectors', 'اپ دیگر', 'add by address url mcp server')
  }
  add('capabilities', 'افزودن قابلیت', 'new mcp server skill pack tool command')
  add('capabilities', 'قابلیت‌های مشترک', 'manage edit allow delete')
  if (actions.schedules && canSchedule !== false) add('schedules', 'وظیفهٔ جدید', 'create recurring reminders daily weekly automation')
  if (actions.usage && hasUsage !== false) {
    add('usage', 'بازهٔ زمانی', 'custom dates calendar period')
    add('usage', 'نرخ موفقیت حافظهٔ نهان', 'cached tokens')
    add('usage', 'خروجی', 'generated tokens')
    add('usage', 'تماس‌ها', 'requests')
    add('usage', 'مصرف گروه بر پایهٔ', 'by model bot breakdown')
    add('usage', 'توکن‌ها در طول زمان', 'statistics chart consumption')
    add('usage', 'فعالیت', 'history heatmap')
  }
  add('secrets', 'افزودن کلید', 'new save secret token')
  add('about', 'به‌روزرسانی‌ها', 'version check install upgrade')
  add('about', 'وب‌سایت', 'صفحهٔ اصلی', 'پیوندها')
  add('about', 'پشتیبانی', 'help contact email', 'پیوندها')
  return rows
}

// A Bot's name and the option following it need not have a space between
// them when the scripts differ. Keep adjacent characters of a name together.
const words = text => text.normalize('NFKC').toLowerCase()
  .replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+/gu, ' $& ')
  .match(/[\p{L}\p{N}\p{M}]+/gu) ?? []
const compact = text => words(text).join('')
const filler = new Set(['a', 'the', 'my', 'for', 'to', 'where', 'is', 'how', 'do', 'can', 'i', 'change', 'set', 'find'])

export function searchSettings(query, context) {
  const parts = words(query)
  if (!parts.length) return []
  const needle = parts.join('')
  const terms = parts.filter(word => !filler.has(word))
  const score = (row) => {
    const title = compact(row.title)
    if (title === needle) return row.target ? 7 : 8
    if (title.startsWith(needle)) return 6
    if (title.includes(needle)) return 5
    if (!terms.length) return 0
    const extra = compact(row.keywords ?? '')
    const path = compact(row.path)
    if (!terms.every(word => title.includes(word) || extra.includes(word) || path.includes(word))) return 0
    if (terms.every(word => title.includes(word))) return 4
    if (terms.some(word => title.includes(word))) return 3
    return terms.some(word => extra.includes(word)) ? 2 : 1
  }
  return settingsIndex(context).map(row => ({ row, rank: score(row) })).filter(item => item.rank)
    .sort((a, b) => b.rank - a.rank).slice(0, 40).map(item => item.row)
}

// The active page can arrive in pieces (desktop locations, model providers, usage).
// Watch just this scroller, never the cached, off-screen Usage page.
export function revealSetting(main, target) {
  const page = main?.querySelector('.bt-settings-scroll:not([data-off])')
  if (!page) return undefined
  const behavior = reducedMotion() ? 'instant' : 'smooth'
  if (!target) {
    page.scrollTo({ top: 0, behavior })
    main.querySelector('h2').focus({ preventScroll: true })
    return undefined
  }
  let observer
  let timer
  let highlighted
  let temporaryFocus
  const clear = () => {
    clearTimeout(timer)
    observer?.disconnect()
    highlighted?.removeAttribute('data-setting-hit')
    temporaryFocus?.removeAttribute('tabindex')
  }
  const reveal = () => {
    const row = [...page.querySelectorAll('[data-setting]')].find(node => {
      if (node.dataset.setting !== target || node.closest('[hidden],[aria-hidden=true],[inert]')) return false
      const folded = node.closest('details:not([open])')
      if (folded) folded.open = true
      return node.checkVisibility?.({ visibilityProperty: true }) !== false
    })
    if (!row) return false
    clear()
    // A held Enter must not activate a button (especially a destructive one).
    const focus = row.matches('button,a') ? row.parentElement : row
    if (focus.tabIndex < 0 && !focus.hasAttribute('tabindex')) {
      temporaryFocus = focus
      focus.tabIndex = -1
    }
    focus.focus({ preventScroll: true })
    row.scrollIntoView({ block: row.offsetHeight > page.clientHeight ? 'start' : 'center', inline: 'nearest', behavior })
    highlighted = row
    row.dataset.settingHit = ''
    timer = setTimeout(clear, 1800)
    return true
  }
  if (!reveal()) {
    observer = new MutationObserver(reveal)
    observer.observe(page, { childList: true, subtree: true, attributeFilter: ['hidden', 'aria-hidden', 'data-setting'] })
    timer = setTimeout(clear, 5000)
  }
  return clear
}

export function SettingsSearch({ pages, roster, actions, hasUsage, canSchedule, onPick, onFocus, leaving }) {
  const field = useRef(null)
  const activeRow = useRef(null)
  const list = useId()
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const results = useMemo(() => searchSettings(query, { pages, roster, actions, hasUsage, canSchedule }),
    [query, pages, roster, actions, hasUsage, canSchedule])
  const active = Math.min(cursor, results.length - 1)
  const expanded = !leaving && query.trim() !== ''
  const change = text => { setQuery(text); setCursor(0) }
  const choose = row => { change(''); onPick(row) }
  useEffect(() => {
    if (leaving) return undefined
    const shortcut = (event) => {
      if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return
      const dialogs = document.querySelectorAll('[aria-modal=true]')
      if (!dialogs[dialogs.length - 1]?.contains(field.current)) return
      event.preventDefault()
      event.stopPropagation()
      field.current.focus()
      field.current.select()
    }
    window.addEventListener('keydown', shortcut, true)
    return () => window.removeEventListener('keydown', shortcut, true)
  }, [leaving])
  useEffect(() => { activeRow.current?.scrollIntoView({ block: 'nearest' }) }, [active, query])
  const keyDown = (event) => {
    if (event.nativeEvent.isComposing) { event.stopPropagation(); return }
    if (event.key === 'Escape' && query) {
      event.preventDefault()
      event.stopPropagation()
      change('')
    } else if (expanded && results.length && ['ArrowUp', 'ArrowDown', 'Enter'].includes(event.key)) {
      event.preventDefault()
      event.stopPropagation()
      if (event.key === 'Enter') choose(results[active])
      else setCursor((active + (event.key === 'ArrowUp' ? -1 : 1) + results.length) % results.length)
    }
  }
  const pattern = results.length ? new RegExp(`(${words(query).join('|')})`, 'iu') : null
  const mark = text => text.split(pattern).map((part, index) => index % 2 ? h('mark', { key: index }, part) : part)
  return h('div', { className: 'bt-settings-find' },
    h('div', { className: 'bt-q-field', onClick: () => field.current?.focus() },
      h(SearchIcon),
      h('input', {
        ref: field, className: 'bt-q-input', value: query, role: 'combobox', autoComplete: 'off', spellCheck: false, maxLength: 120,
        placeholder: t('جست‌وجو در تنظیمات'), title: t('Search settings (Ctrl+K or ⌘K)'), 'aria-label': t('جست‌وجو در تنظیمات'), 'aria-keyshortcuts': 'Control+K Meta+K',
        'aria-autocomplete': 'list', 'aria-expanded': expanded, 'aria-controls': expanded ? list : undefined,
        'aria-activedescendant': expanded && active >= 0 ? `${list}-${active}` : undefined,
        onFocus, onChange: event => change(event.target.value), onKeyDown: keyDown, onBlur: () => change(''),
      }),
      query ? h('button', { type: 'button', className: 'bt-palette-clear', tabIndex: -1, 'aria-label': t('پاک کردن جست‌وجو'), onMouseDown: event => event.preventDefault(), onClick: () => change('') }, h(CloseIcon)) : null),
    expanded ? h('div', { id: list, role: 'listbox', 'aria-label': t('نتایج تنظیمات'), className: 'bt-settings-results', onMouseDown: event => event.preventDefault() },
      results.length ? results.map((row, index) => h('button', {
        key: index, id: `${list}-${index}`, type: 'button', role: 'option', tabIndex: -1, className: 'bt-palette-row',
        ref: active === index ? activeRow : null, 'aria-selected': active === index,
        onMouseMove: () => setCursor(index), onClick: () => choose(row),
      }, h('span', { className: 'bt-palette-text' },
        h('span', { className: 'bt-palette-title' }, mark(row.title)),
        h('span', { className: 'bt-palette-sub' }, mark(row.path)))))
        : h('div', { role: 'status', className: 'bt-set-row' }, t('بدون نتیجه'))) : null)
}
