Отчет по заданию
Ссылка на сайт: https://Stepachka.github.io/deploy-by-python-2/

Этапы сборки (Pipeline):
Install: Установка зависимостей (npm install).

Validate: Проверка валидности HTML с помощью html-validate.

Build:

Конвертация Markdown в HTML (markdown-it).

Вставка контента в кастомный шаблон.

Обработка стилей через PostCSS (autoprefixer, cssnano).

Минификация итогового HTML (html-minifier).

Deploy: Автоматическая отправка папки dist в ветку gh-pages.

Использованные технологии:
GitHub Actions (yml файл в .github/workflows)

PostCSS, HTML Minifier, Markdown-it.