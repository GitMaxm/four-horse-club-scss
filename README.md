# Клуб четырех коней

Одностраничный лендинг шахматного клуба по мотивам «Двенадцати стульев»: шапка с анимированным заголовком, бегущие строки, блок турнира с таблицей, этапы преобразования Васюков и слайдер участников. Статический HTML + SCSS, без фреймворков: Swiper подключается с CDN, слайдеры и мобильная версия этапов работают на ванильном JS.

## Стек

HTML5, SCSS (dart-sass), Autoprefixer, Swiper 11.

## Запуск

Для пересборки стилей нужны dart-sass, autoprefixer и clean-css, удобно через `npx`:

```bash
npx sass scss/main.scss css/main.css --no-source-map
npx postcss css/main.css -o css/main.css --use autoprefixer
npx cleancss -o css/main.min.css css/main.css
```

Дальше достаточно открыть `index.html` в браузере или поднять любой статический сервер.

## Структура

- `index.html` — разметка страницы
- `scss/main.scss` — входная точка стилей, собирает блоки из `scss/base/` и `scss/blocks/`
- `js/index.js` — инициализация Swiper, мобильный слайдер этапов собирается из списка на странице
- `css/main.css`, `css/main.min.css` — скомпилированные стили, подключается `main.css`
- `img/` — изображения по секциям

## Деплой

GitHub Pages раздаёт корень ветки `main`. Сайт: <https://gitmaxm.github.io/four-horse-club-scss/>.
