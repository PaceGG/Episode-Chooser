<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Версии секундомера

Перед сборкой нового релиза обнови `APP_VERSION` в `core/constants/stopwatch.constants.ts` и суффикс `CACHE_NAME` в `public/sw.js`. Используй один номер для приложения и кэша. Повторная сборка того же релиза сохраняет его номер.

Формат версии — `a.b.c` или `a.b.c.d`.

- `a` меняется при полном переписывании приложения на другом движке или платформе.
- `b` повышается при добавлении функциональности или изменении пользовательского сценария, например при появлении управления катами.
- `c` повышается при небольших изменениях без изменения основной логики, например при добавлении темы, изменении размера, формы или вида иконок.
- `d` повышается при хотфиксе или исправлении ошибки в существующей логике. Если таких изменений нет, четвёртую часть опускаем.

При чистом рефакторинге без изменений функциональности, интерфейса и поведения не повышай версию и не запускай `npm run build`. Для проверки используй линтер, проверку типов и подходящие тесты.

После `npm run build` проверь номер в готовой сборке `../stopwatch-next` и её `sw.js`. В интерфейсе версию показывает удержание кнопки копирования.

## Компоненты-контейнеры

Контейнер отвечает только за композицию и расположение дочерних компонентов. Например, `MainDisplay` задаёт порядок элементов дисплея. Он не подписывается на таймер, не форматирует время и не управляет видимостью подписей.

Каждый самостоятельный дочерний компонент получает нужные данные из хранилища, контекста или хуков и отвечает за свою логику и отображение. Не передавай такие данные через промежуточные компоненты. Для переиспользуемых презентационных компонентов используй пропсы.

Храни styled-компоненты в `styled.tsx`, а типы и интерфейсы в `types.ts` рядом с компонентом, которому они принадлежат.
