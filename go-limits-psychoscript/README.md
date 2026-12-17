# go-limits-psychoscript

Компактный виджет лимитов подписки **OpenCode Go** в боковой панели OpenCode Desktop (2.6.0+, Psychoscript GUI-плагин). Отдельный плагин, не связанный со старым `go-limits`.

![Виджет лимитов OpenCode Go](docs/limits.png)

Показывает три полосы-индикатора в слоте сайдбара `sidebar.section`:

| Метка (ru) | Метка (en) | Лимит       |
| ---------- | ---------- | ----------- |
| `5ч`       | `5h`       | пятичасовой |
| `Нед`      | `Week`     | недельный   |
| `Мес`      | `Month`    | месячный    |

- Процент использования и время до сброса — во всплывающей подсказке строки и в общей подсказке виджета.
- Клик по виджету открывает `workspace.usageURL` в системном браузере (`System.OpenExternal`), а если URL ещё нет — обновляет данные.
- Данные обновляются каждые 30 секунд, при возврате фокуса в окно, при смене активной сессии и по команде из палитры.
- Цвета — только семантические токены `ui.*`: `surface-inverse` (< 75 %), `status-warning` (75–95 %), `status-danger` (≥ 95 % или лимит исчерпан), `surface-3` для фона полосы, `text-faint` для подписей.
- ru/en локализация определяется по `I18n.Locale()`.

## Команды

- `OpenCode Go: обновить лимиты` / `OpenCode Go: refresh limits`
- `OpenCode Go: открыть Console` / `OpenCode Go: open Console`

## Как это работает

Плагин использует Psychoscript-контракт `1.21`: окно (`defineWindow`) читает endpoint
`/api/experimental/usage/limits?location%5Bdirectory%5D=...` через `Server.RequestAsync`
и рисует декларативные узлы `@opencode/ui` в слот `sidebar.section`. Состояние
(данные, ошибка) хранится в замыкании окна и передаётся в рендер через
`ctx.CreateSignal()` + `view.Memo`. Таймер опроса — `task.delay(30, ...)`.

DOM, `document`/`window`, Solid, CSS-инъекции и Vite-бандл не используются.

## Установка и загрузка

Плагин лежит в глобальной папке плагинов (`~/.config/opencode/plugins/go-limits-psychoscript`).
OpenCode Desktop 2.6.0 обнаруживает `plugin.toml` в папке плагина и загружает
указанный в `entry` файл `init.js` как Psychoscript-модуль (CommonJS,
`require("@opencode/plugin")` и `require("@opencode/ui")`).

Сборка не требуется. После изменения `init.js` перезапустите Desktop или
перезагрузите плагины (`/reload`).

## Файлы

- `plugin.toml` — манифест плагина (`id = "go-limits-psychoscript"`, `contract = "1.21"`, `entry = "init.js"`).
- `init.js` — вся логика виджета и команд.
- `docs/` — иллюстрации виджета.
