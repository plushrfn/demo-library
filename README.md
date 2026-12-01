# Библиотека - demo-сервис

Demo-сервис, демонстрирующий вход через Vault по OAuth 2.0 и получение
разрешённых данных. Повторяет подход «Доставки» (BE-016), но без
синхронизации: Библиотека запрашивает только чтение полей.

## Структура

- `backend/` — Go-сервис: OAuth Authorization Code + PKCE, получение
  статуса согласия (BE-014) и разрешённых полей (BE-014); отдаёт страницу
  сервиса и её стили.
- `frontend/` — папка для интерфейса demo-сервиса;
  файлы совпадают с теми, что backend встраивает в страницу.
- `docker-compose.yml` — запуск сервиса в контейнере; `backend/Dockerfile`
  собирает образ.

## Предусловия

1. Запущен стек PDV: `docker compose up -d --build` в папке `project/`.
2. В `project/backend/oauth-clients.example.json` есть клиент `library`
   с redirect_uri `http://localhost:8091/callback`.
3. В PDV зарегистрирован пользователь, в Vault заполнены поля
   (`full_name`, `email`, `birth_date`).

## Запуск (Go напрямую)

```powershell
cd backend
go run .
```

## Запуск (Docker)

```powershell
docker compose up --build
```

Сервис: http://localhost:8091. При запуске из основного проекта отдельный
Compose для «Библиотеки» запускать не нужно.

## Демо-сценарий

1. Откройте http://localhost:8091, выберите поля и нажмите
   «Подключить Personal Data Vault».
2. На экране согласия PDV разрешите запрошенные поля. Сервис получит
   access-токен и покажет данные читателя из Vault.
3. Отзовите согласие в PDV («Подключённые сервисы» → «Отозвать доступ») —
   сервис получит 403 и покажет сообщение об отзыве.

## Настройка

Переменные окружения: `PORT`, `VAULT_URL`, `PUBLIC_VAULT_URL`, `CLIENT_ID`,
`REDIRECT_URI`, `SCOPES` — см. `.env.example`. Токен хранится в HttpOnly-cookie
сервиса и не попадает в HTML.

`VAULT_URL` задаёт адрес API для запросов backend. `PUBLIC_VAULT_URL` задаёт
адрес для перехода пользователя на авторизацию. По умолчанию он равен
`http://localhost:3000/api`, чтобы браузер использовал веб-клиент PDV.
