# HTTP-MySQL-Adapter

## Описание

**http-mysql-adapter –** небольшое самописное приложение на Node.js, обеспечивающее возможность выполнять запросы к MySQL базам данных через HTTP запросы. Данное приложение, запускается локально на порту 10386 и изначально предназначено для обеспечения возможности выполнять SQL запросы к БД через Postman.

## Запуск приложения

Для запуска приложения http-mysql-adapter на своём компьютере необходимо:

1. Клонировать к себе данный репозиторий
2. Перейти в директорию с исходным кодом:
    ```bash
    cd http-mysql-adapter
    ```
3. Собрать образ приложения:
    ```bash
    docker build -t http-mysql-adapter .
    ```
4. Запустить контейнер с пробросом порта:
    ```bash
    docker run -d -p 10386:10386 http-mysql-adapter
    ```

> На MacOS, управляющей устройством с архитектурой arm64 может возникнуть предупреждение вида \
    ` WARNING: The requested image's platform (linux/amd64) does not match the detected host platform (linux/arm64/v8) and no specific platform was requested` \
 Это не должно сказаться на работе приложения, но для исключения такой ситуации команду docker run нужно дополнить флагом **--platform linux/amd64** чтобы Docker включил эмуляцию и запустил amd64 образ на arm64 хосте: \
    `docker run --platform linux/amd64 -d -p 10386:10386 http-mysql-adapter`

После выполнения этих действий http-mysql-adapter будет доступен по адресу <http://localhost:10386>.
Для ознакомления с *OpenAPI* документацией можно будет перейти по адресу <http://localhost:10386/api-docs>

## Остановка приложения

Для остановки запущенного приложения **http-mysql-adapter** на своём компьютере необходимо:

1. Узнать ID запущенного контейнера запуском следующей команды в терминале:
    ```bash
    docker ps
    ```
    Эта команда покажет список всех запущенных контейнеров, например:
    ```
    CONTAINER ID   IMAGE                COMMAND                  CREATED         STATUS         PORTS                                             NAMES
    b9aac076d485   http-mysql-adapter   "docker-entrypoint.s…"   4 minutes ago   Up 4 minutes   0.0.0.0:10386->10386/tcp, [::]:10386->10386/tcp   charming_buck
    ```
2. В терминале выполнить команду для остановки контейнера:
    ```bash
    docker stop ${container_id}
    ```
    где `${container_id}` – ID из колонки CONTAINER ID в результате выполнения команды из предыдущего шага.
    
## Использование приложения через Postman

Во фрагментах кода нижеприведённых разделов применяются следующие обозначения: \
`${host}` – хост БД, к которой требуется подключиться для выполнения запроса; \
`${port}` – порт БД, к которой требуется подключиться для выполнения запроса; \
`${user}` – имя пользователя, имеющего доступ к БД, к которой требуется \ подключиться для выполнения запроса; \
`${password}` –  пароль от учётной записи {{user}}; \
`${database}` – Схема БД, к которой будет производиться обращение; \
`${SQL_request}` – SQL запрос, который требуется выполнить.

### Обращение через запрос

1. Импортировать нижеприведённый **POST** запрос:
    ```bash
    curl --location 'http://localhost:10386/call' \
    --header 'Content-Type: application/json' \
    --data '{
        "host": "${host}", 
        "port": ${port}, 
        "user": "${user}", 
        "password": "${password}",
        "database": "${database}", 
        "query": "${SQL_request}"
    }'
    ```
2. Отправить импортированный запрос.

### Обращение внутри скрипта

```js
const response = await pm.sendRequest({
        url: "http://localhost:10386/call",
        method: "POST",
        header: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            "host": "${host}",
            "port": ${port},
            "user": "${user}",
            "password": "${password}",
            "database": "${database}",
            "query": "${SQL_request}"})
    });
```
