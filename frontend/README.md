# Frontend demo-сервиса «Библиотека»

Папка для задачи FE-008 «Сверстать интерфейс demo-сервиса "Библиотека"»
(Никита Комаров, Sprint 6). Backend находится в `../backend` и встраивает
эти файлы (`index.html`, `styles.css`, `app.js`) в страницу сервиса —
тест `TestFrontendTemplateMatchesEmbeddedPage` проверяет, что копии
совпадают.

Контракты API, на которые опирается интерфейс:

- `GET /services/consent` — статус согласия (Bearer-токен OAuth);
- `GET /services/data?fields=...` — разрешённые поля и значения.

Полное описание — в Swagger UI PDV: http://localhost:8080/swagger/index.html
(раздел `services`).
