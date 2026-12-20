# Менеджер задач

Простое веб-приложение для управления задачами. Можно создать задачу, посмотреть список, поменять статус и удалить.

## Что где лежит

- `database/schema.sql` — SQL-скрипт, который создаёт таблицу `tasks`
- `backend/` — сервер на Express (API)
- `frontend/` — сайт на React
- `python/export_tasks.py` — скрипт, который выгружает задачи в CSV

## Что делает каждый файл

### База данных

- `database/schema.sql` — создаёт таблицу `tasks` с полями id, title, description, status, created_at. Статус может быть только new, in_progress или done.

### Backend

- `package.json` — список библиотек и команды запуска
- `.env.example` — пример настроек (порт и адрес базы данных)
- `src/server.js` — запускает сервер
- `src/app.js` — настраивает приложение и подключает маршруты
- `src/config/db.js` — подключение к PostgreSQL
- `src/routes/tasks.js` — адреса API (GET, POST, PUT, DELETE)
- `src/controllers/tasksController.js` — код для каждого запроса: проверка данных и работа с базой
- `src/middleware/errorHandler.js` — обработка ошибок, чтобы сервер отвечал понятным сообщением
- `scripts/initDb.js` — создаёт таблицу в базе по файлу schema.sql

### Frontend

- `package.json` — библиотеки и команды запуска
- `vite.config.js` — настройки Vite, запросы на `/api` отправляются на сервер (порт 3000)
- `index.html` — главная страница
- `src/main.jsx` — точка входа React
- `src/App.jsx` — вся страница: форма создания, таблица задач, смена статуса и удаление
- `src/api.js` — функции для запросов к серверу
- `src/styles.css` — стили

### Python

- `export_tasks.py` — берёт все задачи из PostgreSQL и сохраняет в файл tasks.csv
- `requirements.txt` — нужные библиотеки
- `.env.example` — пример настроек для подключения к базе

### Docker

- `docker-compose.yml` — запускает базу данных, backend и frontend в контейнерах, а также Python-скрипт экспорта
- `backend/Dockerfile` — собирает образ backend
- `frontend/Dockerfile` — собирает React и кладёт сайт в nginx
- `frontend/nginx.conf` — настройки nginx, запросы на `/api` идут в контейнер backend
- `python/Dockerfile` — образ для скрипта экспорта
- `.dockerignore` — файлы, которые не попадают в образы

### Остальное

- `.gitignore` — файлы, которые не нужно загружать в Git
- `git_commits.sh` — скрипт для создания коммитов

## Что использовал

- Node.js 18
- PostgreSQL
- Python 3.15