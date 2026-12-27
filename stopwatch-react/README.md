# Секундомер на Next.js

Для разработки запусти `npm ci` после клонирования и `npm run dev` из папки `stopwatch-react`.

[Договорённости об архитектуре секундомера](docs/architecture.md)

## Сборка для GitHub Pages

Выполни `npm run build` в этой папке. Next.js создаст статический сайт в `out`, а скрипт `postbuild` обновит папку `stopwatch-next` в корне репозитория. Правки вноси в исходники, сборка перезаписывает готовые файлы.

Для публикации из корня ветки `main` добавь в Git папки `stopwatch-react` и `stopwatch-next`, корневые файлы `.gitignore` и `.nojekyll`, затем сделай commit и push. Файл `.nojekyll` нужен для раздачи каталога `_next`.

Адрес после публикации — https://pacegg.github.io/Episode-Chooser/stopwatch-next/. Старая версия остаётся в `stopwatch`.

Если задать другой путь через `NEXT_PUBLIC_BASE_PATH`, готовая сборка останется только в `out`.
