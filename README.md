## Клиент
#### React.js + Vite + TypeScript
Локальная сборка без docker
`npm install` & `npm run dev`

## Сервер
#### Nest.js + PostgreSQL & TypeORM + TypeScript
Локальная сборка без docker
* создать файл `.env` в корне `./server` со следующим содержимым: 
````dotenv
DB_HOST=хост БД
DB_PASSWORD=пароль от БД
DB_USER=имя пользователя БД
DB_NAME=название БД
DB_PORT=Порт БД
````
* запуск `npm install && npm install -g @nestjs/cli` 
* затем `npm run start:dev`

по-умолчанию проект должен запуститься по адресу `localhost:3000`

# Запуск всего проекта с docker compose
Создайте в корне .env файл со следующим содержимым

````dotenv
DB_HOST=database
DB_PASSWORD=пароль для БД
DB_USER=имя пользователя БД
DB_NAME=название для БД
DB_PORT=5432
COMPOSE_LOG_LEVEL=DEBUG #опционально ERROR, WARN, INFO
COMPOSE_PROJECT_NAME=some_project_name #опционально
````
Далее из корня запуск `docker compose --profile admin up` или `docker compose up` если не нужно администрировать БД 

Сервер запустится по адресу `localhost:3000`<br>
Клиент запустится по адресу `localhost:8080`<br>
Adminer (для БД) запустится по адресу `localhost:8888`