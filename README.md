# TEM — сайт из арт-объектов

Статический сайт (GitHub Pages), без сборки. Открыть локально: `python3 -m http.server` и зайти на http://localhost:8000.

## Технологии
- GSAP 3.15 + ScrollTrigger + SplitText — параллакс, закреплённая горизонтальная галерея, раскрытие по clip-path
- Lenis 1.3 — плавный скролл, синхронизирован со ScrollTrigger
- CSS scroll-driven animations (`animation-timeline: view()/scroll()`) — прогресс-бар и «загорающийся» текст без JS
- View Transitions API — плавная смена языка
- Глубина в герое от мыши и от наклона телефона; `prefers-reduced-motion` отключает анимации

## Как заменить фото арт-объектов
1. Положить фото в `assets/objects/` (лучше JPG/WebP, по длинной стороне 1600–2000 px).
2. В `js/content.js` в массиве `TEM_OBJECTS` поменять `img`, название и историю на трёх языках.
3. `depth` — сила параллакса: 0.4 далеко/медленно, 1.6 близко/быстро.

Видео — массив `TEM_VIDEOS` там же (вертикальные MP4, H.264, до ~3 МБ).
Телефон, Zalo, часы работы — `TEM_CONFIG` (ещё не подтверждены владельцем).

## Страницы
- `/` — главная (VI / EN / RU)
- `/zalo/ca-phe-trung.html` — посадочная под Zalo Ads: яичный кофе
- `/zalo/khong-gian-nghe-thuat.html` — посадочная под Zalo Ads: арт-пространство
