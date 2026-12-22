import { createElement as h, Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { isMainOf } from './sources.js'
import { currentPart } from './text.js'
import { GearIcon, PinIcon, UnreadIcon, PencilIcon, StarLineIcon, CopyIcon, HideIcon, TrashIcon, DuplicateIcon, EraseIcon } from './icons.js'
import { useEscape } from './overlay-hooks.js'
import { t } from './i18n.js'

export function ContextMenu({ menu, roster, actions, leaving = false }) {
  useEscape(() => actions.closeMenu())
  useEffect(() => {
    const onDown = (event) => { if (!(event.target instanceof Element) || !event.target.closest('.bt-menu')) actions.closeMenu() }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [])
  const ref = useRef(null)
  const [place, setPlace] = useState({ left: menu.x, top: menu.y })
  // The label of an entry clicked once that asks for a second click.
  const [confirming, setConfirming] = useState(null)
  useLayoutEffect(() => {
    const box = ref.current?.getBoundingClientRect()
    if (!box) return
    setPlace({ left: Math.max(8, Math.min(menu.x, window.innerWidth - box.width - 8)), top: Math.max(8, Math.min(menu.y, window.innerHeight - box.height - 8)) })
  }, [menu.x, menu.y])
  if (menu.kind === 'agent' || menu.kind === 'agent-session') return h(AgentMenu, { menu, roster, actions, leaving })
  const bot = roster.byId[menu.id]
  const room = roster.roomsById[menu.id]
  const entry = bot ?? room
  if (entry === undefined) return null
  const isMainBot = isMainOf(roster, menu.id)
  const isTile = roster.mainBotId === menu.id
  const mainCount = (roster.mainBotIds ?? []).length
  const groups = [
    [
      isTile ? null : [entry.pinned ? t('برداشتن سنجاق') : t('سنجاق'), PinIcon, () => actions.setFlags(menu.id, { pinned: !entry.pinned })],
      [t('علامت‌گذاری به‌عنوان ناخوانده'), UnreadIcon, () => actions.markUnread(menu.id)],
    ],
    [
      bot ? [t('تغییر نام بات'), PencilIcon, () => actions.renameBot(bot.id)] : null,
      bot ? [t('ویرایش بات'), GearIcon, () => actions.openSettings('bots', bot.id)] : null,
      room ? [t('تنظیمات گروه'), GearIcon, () => actions.openSettings('groups', room.id)] : null,
      room ? [t('تغییر نام گروه'), PencilIcon, () => actions.renameBot(room.id)] : null,
      bot ? [t('تکثیر'), DuplicateIcon, async () => { const copy = await actions.duplicateBot(bot.id); actions.openSession(copy.id) }] : null,
      bot && !isMainBot ? [t('بات اصلی کن'), StarLineIcon, () => actions.setMain(bot.id, true)] : null,
      bot && isMainBot && mainCount > 1 ? [t('حذف نقش بات اصلی'), StarLineIcon, () => actions.setMain(bot.id, false)] : null,
    ],
    [[t('کپی شناسهٔ گفتگو'), CopyIcon, () => navigator.clipboard?.writeText(bot ? currentPart(bot) : menu.id)]],
    [
      bot ? [t('پاک کردن گفتگو'), EraseIcon, async () => { await actions.clearChat(bot.id); actions.openSession(bot.id) }, true, t('برای پاک کردن دوباره کلیک کنید')] : null,
      isMainBot ? null : [t('پنهان از نوار کناری'), HideIcon, () => actions.setFlags(menu.id, { hidden: true })],
      isMainBot ? null : [room ? t('حذف گروه') : t('حذف'), TrashIcon, () => (bot ? actions.deleteBot(bot.id) : actions.deleteRoom(menu.id)), true],
    ],
  ].map(group => group.filter(Boolean)).filter(group => group.length > 0)
  return h('div', { ref, className: 'bt-menu', role: 'menu', 'aria-label': t('{name} actions', { name: bot?.name ?? room.name }), style: place, 'data-leaving': leaving || undefined },
    groups.map((group, index) => h(Fragment, { key: index },
      index > 0 ? h('div', { className: 'bt-menu-sep', role: 'separator' }) : null,
      group.map(([label, Icon, run, danger, again]) => h('button', {
        key: label, type: 'button', role: 'menuitem', className: danger ? 'bt-danger' : undefined, 'data-confirm': (again && confirming === label) || undefined,
        onClick: () => {
          if (again && confirming !== label) { setConfirming(label); return }
          actions.closeMenu()
          void Promise.resolve(run()).catch(error => actions.reportError(error, 'menu'))
        },
      }, h(Icon), again && confirming === label ? again : label)))))
}

// Menus for the Engine Agent row and its Sessions; none of the Bot entries apply.
function AgentMenu({ menu, roster, actions, leaving }) {
  const ref = useRef(null)
  const [place, setPlace] = useState({ left: menu.x, top: menu.y })
  useLayoutEffect(() => {
    const box = ref.current?.getBoundingClientRect()
    if (!box) return
    setPlace({ left: Math.max(8, Math.min(menu.x, window.innerWidth - box.width - 8)), top: Math.max(8, Math.min(menu.y, window.innerHeight - box.height - 8)) })
  }, [menu.x, menu.y])
  const agent = roster.agentsById[menu.kind === 'agent' ? menu.id : menu.agentId]
  if (agent === undefined) return null
  const groups = menu.kind === 'agent'
    ? [
        [
          [agent.pinned ? t('برداشتن سنجاق') : t('سنجاق'), PinIcon, () => actions.setFlags(agent.id, { pinned: !agent.pinned })],
        ],
        [
          [t('حذف ایجنت موتور'), TrashIcon, () => actions.removeAgent(agent.id), true],
        ],
      ]
    : [
        [
          [t('تغییر نام'), PencilIcon, () => actions.beginAgentRename(menu.id)],
        ],
        [
          [t('بایگانی'), TrashIcon, () => actions.archiveAgentSession(agent.id, menu.id), true],
        ],
      ]
  return h('div', { ref, className: 'bt-menu', role: 'menu', 'aria-label': menu.kind === 'agent' ? 'ایجنت موتور' : t('عملیات جلسه'), style: place, 'data-leaving': leaving || undefined },
    groups.map((group, index) => h(Fragment, { key: index },
      index > 0 ? h('div', { className: 'bt-menu-sep', role: 'separator' }) : null,
      group.map(([label, Icon, run, danger]) => h('button', {
        key: label, type: 'button', role: 'menuitem', className: danger ? 'bt-danger' : undefined,
        onClick: () => { actions.closeMenu(); void Promise.resolve(run()).catch(error => console.warn('[apmixbot]', error)) },
      }, h(Icon), label)))))
}
