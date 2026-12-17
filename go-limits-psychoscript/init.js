"use strict"

const ui = require("@opencode/ui")
const plugin = require("@opencode/plugin")

/**
 * Compact OpenCode Go allowance in the desktop sidebar.
 *
 * Psychoscript window half: reads /api/experimental/usage/limits and renders
 * declarative ui.* nodes into the sidebar.section slot. Refreshes every 30s,
 * on window focus, and when the routed session changes.
 */

const POLL_SECONDS = 30
const METER_KEYS = ["rolling", "weekly", "monthly"]

function isRu(locale) {
  const id = locale && (locale.id || locale.tag)
  return String(id || "").toLowerCase().indexOf("ru") === 0
}

function shortDuration(ms, ru) {
  if (!Number.isFinite(ms) || ms <= 0) return ru ? "сейчас" : "now"
  const totalMinutes = Math.floor(ms / 60000)
  const days = Math.floor(totalMinutes / 1440)
  const hours = Math.floor((totalMinutes % 1440) / 60)
  const minutes = totalMinutes % 60
  if (days > 0) return ru ? `${days} д ${hours} ч` : `${days}d ${hours}h`
  if (hours > 0) return ru ? `${hours} ч ${minutes} мин` : `${hours}h ${minutes}m`
  return ru ? `${minutes} мин` : `${minutes}m`
}

function clampPercent(meter) {
  const value = meter && Number.isFinite(meter.percent) ? meter.percent : 0
  return Math.max(0, Math.min(100, value))
}

function stateOf(meter) {
  const percent = clampPercent(meter)
  if ((meter && meter.limited) || percent >= 95) return "danger"
  if (percent >= 75) return "warn"
  return "ok"
}

module.exports = plugin.defineWindow((ctx) => {
  const i18n = ctx.GetService("I18n")
  const server = ctx.GetService("Server")
  const system = ctx.GetService("System")
  const sessions = ctx.GetService("Sessions")
  const servers = ctx.GetService("Servers")
  let composer = null
  try {
    composer = ctx.GetService("Composer")
  } catch (e) {
    composer = null
  }

  const signal = ctx.CreateSignal()
  let state = { data: null, failed: false }
  let disposed = false
  let refreshing = false
  let slotServer = null

  function labels(ru) {
    return ru
      ? { rolling: "5ч", weekly: "Нед", monthly: "Мес" }
      : { rolling: "5h", weekly: "Week", monthly: "Month" }
  }

  function titles(ru) {
    return ru
      ? { rolling: "5-часовой лимит", weekly: "Недельный лимит", monthly: "Месячный лимит" }
      : { rolling: "5-hour limit", weekly: "Weekly limit", monthly: "Monthly limit" }
  }

  function activeDirectory() {
    try {
      if (composer && composer.Active()) {
        const dir = composer.Directory()
        if (dir) return dir
      }
    } catch (e) {
      // fall through to the routed session
    }
    try {
      const routed = sessions.Routed()
      if (routed && routed.directory) return routed.directory
    } catch (e) {
      // no routed session
    }
    return ""
  }

  function activeServerKey() {
    if (slotServer) return slotServer
    try {
      const current = servers.Current()
      if (current) return current
    } catch (e) {
      // use the window's default server
    }
    return null
  }

  async function refresh() {
    if (disposed || refreshing) return
    refreshing = true
    try {
      const directory = activeDirectory()
      const base = "/api/experimental/usage/limits"
      const path = directory
        ? base + "?location%5Bdirectory%5D=" + server.EncodeUri(directory)
        : base
      const options = { timeout: 10 }
      const key = activeServerKey()
      if (key) options.server = key

      const res = await server.RequestAsync("GET", path, null, options)
      if (disposed) return

      if (res && res.ok) {
        const json = res.json
        const payload = json && json.data && !json.workspace ? json.data : json
        state = { data: payload || null, failed: false }
      } else {
        state = { data: state.data, failed: true }
      }
    } catch (e) {
      if (!disposed) state = { data: state.data, failed: true }
    } finally {
      refreshing = false
      if (!disposed) signal.Fire()
    }
  }

  function openConsole() {
    const data = state.data
    const url = data && data.workspace && data.workspace.usageURL
    if (url) {
      try {
        system.OpenExternal(url)
        return
      } catch (e) {
        // fall back to refreshing
      }
    }
    refresh()
  }

  function poll() {
    if (disposed) return
    task.delay(POLL_SECONDS, async () => {
      await refresh()
      poll()
    })
  }

  function meterRow(key, meter, ru, localized, named, now) {
    const labelsMap = labels(ru)
    const titlesMap = titles(ru)
    const percent = clampPercent(meter)
    const rounded = Math.round(percent)
    const st = stateOf(meter)
    const resetsAt = meter && Number.isFinite(meter.resetsAt) ? meter.resetsAt : 0
    const reset = shortDuration(resetsAt - now, ru)
    const limited = !!(meter && meter.limited)
    const valueText = limited ? (ru ? "лимит" : "max") : `${rounded}%`
    const fillColor =
      st === "danger" ? "status-danger" : st === "warn" ? "status-warning" : "surface-inverse"
    const pctColor = st === "danger" ? "status-danger" : "text-faint"
    const help = ru
      ? `${titlesMap[key]}: ${rounded}% · сброс через ${reset}`
      : `${titlesMap[key]}: ${rounded}% · resets in ${reset}`

    return ui.row(
      {
        key: key,
        w: "full",
        gap: 6,
        align: "center",
        help: help,
      },
      [
        ui.text(labelsMap[key], {
          key: "label",
          w: 30,
          size: 9.5,
          color: "text-faint",
          noWrap: true,
        }),
        ui.box(
          {
            key: "bar",
            grow: 1,
            h: 4,
            radius: 999,
            fill: "surface-3",
            clip: true,
          },
          [
            ui.box({
              key: "fill",
              w: `${percent}%`,
              h: "full",
              radius: 999,
              fill: fillColor,
            }),
          ],
        ),
        ui.text(valueText, {
          key: "pct",
          w: 34,
          size: 9.5,
          tabular: true,
          textAlign: "end",
          color: pctColor,
          noWrap: true,
        }),
      ],
    )
  }

  function build(locale) {
    const ru = isRu(locale)
    const data = state.data
    const go = data && data.go
    const now = system.Now()

    if (!go) {
      const msg = state.failed
        ? ru
          ? "Не удалось получить лимиты"
          : "Could not load limits"
        : ru
          ? "Лимиты Go недоступны"
          : "Go limits unavailable"

      return ui.col(
        {
          key: "root",
          w: "full",
          px: 6,
          py: 5,
          gap: 2,
          radius: 5,
          role: "button",
          focusable: true,
          cursor: "pointer",
          hover: "surface-hover",
          label: msg,
          help: msg,
          onPress: openConsole,
        },
        [
          ui.text("OpenCode Go", {
            key: "brand",
            size: 10,
            weight: "semibold",
            color: "text-faint",
            noWrap: true,
          }),
          ui.text(msg, {
            key: "msg",
            size: 9.5,
            color: "text-faint",
          }),
        ],
      )
    }

    const localized = labels(ru)
    const named = titles(ru)
    const rows = []
    for (let i = 0; i < METER_KEYS.length; i++) {
      const key = METER_KEYS[i]
      rows.push(meterRow(key, go[key], ru, localized, named, now))
    }

    const summary = METER_KEYS.map((key) => {
      const meter = go[key]
      return `${localized[key]} ${Math.round(clampPercent(meter))}%`
    }).join(" · ")
    const wsName = data.workspace && data.workspace.name
    const ws = wsName ? `${wsName} · ` : ""
    const url = data.workspace && data.workspace.usageURL
    const rootHelp = url
      ? ru
        ? `${ws}Лимиты OpenCode Go. Нажмите, чтобы открыть Console.`
        : `${ws}OpenCode Go limits. Click to open Console.`
      : "OpenCode Go"

    const children = [
      ui.text("OpenCode Go", {
        key: "brand",
        size: 10,
        weight: "semibold",
        color: "text-faint",
        noWrap: true,
      }),
    ]
    for (let i = 0; i < rows.length; i++) children.push(rows[i])

    return ui.col(
      {
        key: "root",
        w: "full",
        px: 6,
        py: 4,
        gap: 1,
        radius: 5,
        role: "button",
        focusable: true,
        cursor: "pointer",
        hover: "surface-hover",
        label: summary,
        help: rootHelp,
        onPress: openConsole,
      },
      children,
    )
  }

  // Anchor where the active server is known to the window half.
  ctx.AddSlot({
    id: "go-limits-sidebar",
    at: "sidebar.section",
    order: -10,
    render(view, props) {
      if (props && props.server) slotServer = props.server
      const locale = i18n.Locale()
      const version = `${signal.Version()}:${locale && locale.id}`
      return view.Memo("go-limits", version, () => build(locale))
    },
  })

  ctx.FocusChanged.Connect((focused) => {
    if (focused) refresh()
  })
  sessions.RoutedChanged.Connect(() => {
    refresh()
  })
  i18n.Changed.Connect(() => {
    signal.Fire()
  })
  ctx.Disposing.Connect(() => {
    disposed = true
  })

  const ru = isRu(i18n.Locale())
  ctx.AddCommand({
    id: "refresh",
    title: ru ? "OpenCode Go: обновить лимиты" : "OpenCode Go: refresh limits",
    keywords: "go limits usage quota subscription",
    group: "OpenCode Go",
    run: () => refresh(),
  })
  ctx.AddCommand({
    id: "console",
    title: ru ? "OpenCode Go: открыть Console" : "OpenCode Go: open Console",
    keywords: "go usage console billing",
    group: "OpenCode Go",
    run: () => openConsole(),
  })

  refresh()
  poll()
})
