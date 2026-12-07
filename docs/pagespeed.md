# Скорость: старый сайт и новый (PageSpeed Insights)

Замер 7 дек 2026, 22:46 (Алматы), https://pagespeed.web.dev, Lighthouse 13.6.0. Оба сайта замерены в одно время.
Старый сайт PageSpeed открыл как `https://bellagio.kz/?lang=en` (сайт сам туда перенаправляет).

## Оценка «Производительность» (Performance), из 100

| | Старый bellagio.kz | Новый bellagio-redesign.pages.dev |
|---|---|---|
| Телефон | **77** | **98** |
| Компьютер | **95** | **100** |

## Подробно (телефон: эмуляция Moto G Power, медленный 4G)

| Показатель (что значит) | Старый | Новый |
|---|---|---|
| First Contentful Paint (когда появилось хоть что-то) | 1,6 с | 0,8 с |
| Largest Contentful Paint (когда загрузилась главная картинка/текст) | 4,8 с | 1,8 с |
| Total Blocking Time (страница «зависла» и не реагирует) | 0 мс | 0 мс |
| Cumulative Layout Shift (прыгает ли вёрстка при загрузке) | 0,027 | 0 |
| Speed Index (как быстро заполняется экран) | 5,6 с | 3,7 с |

## Подробно (компьютер)

| Показатель | Старый | Новый |
|---|---|---|
| First Contentful Paint | 0,6 с | 0,2 с |
| Largest Contentful Paint | 0,8 с | 0,4 с |
| Total Blocking Time | 120 мс | 0 мс |
| Cumulative Layout Shift | 0,014 | 0,001 |
| Speed Index | 1,8 с | 0,4 с |

## Другие оценки (для полноты)

| | Старый телефон | Новый телефон | Старый компьютер | Новый компьютер |
|---|---|---|---|---|
| Accessibility (доступность) | 66 | 100 | 83 | 100 |
| Best Practices | 96 | 100 | 54 | 100 |
| SEO | 77 | 66 | 92 | 66 |

SEO у нового ниже **специально**: по правилам задания сайт закрыт от поисковиков (`noindex`), и PageSpeed за это снимает баллы.

## Вывод

Новый сайт быстрее старого и на телефоне, и на компьютере. Главное различие — на телефоне: главный блок появляется за 1,8 с вместо 4,8 с.

Оценки PageSpeed немного «плавают» от замера к замеру (±несколько баллов), поэтому сравнивать лучше замеры, сделанные в одно время, как здесь.

## Скриншоты

- `docs/screenshots/new/d6-pagespeed-old-mobile.webp` — старый, телефон (77)
- `docs/screenshots/new/d6-pagespeed-new-mobile.webp` — новый, телефон (98)
- `docs/screenshots/new/d6-pagespeed-old-desktop.webp` — старый, компьютер (95)
- `docs/screenshots/new/d6-pagespeed-new-desktop.webp` — новый, компьютер (100)

## Ссылки на отчёты

- Старый: https://pagespeed.web.dev/analysis/https-bellagio-kz/4ct4xb7ohdb7l4z91djk8o?form_factor=mobile
- Новый: https://pagespeed.web.dev/analysis/https-bellagio-redesign-pages-dev/q5d0x0zsz004yz5fls6t9l?form_factor=mobile
