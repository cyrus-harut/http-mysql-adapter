# Используем официальный базовый образ Node.js
FROM node:18-alpine

# Рабочая директория внутри контейнера
WORKDIR /app

# Копируем package.json и package-lock.json (если есть)
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci --only=production && \
    addgroup -g 1001 -S appgroup && \
    adduser -S appuser -u 1001 -G appgroup && \
    chown -R appuser:appgroup /app

USER appuser

# Копируем весь исходный код в контейнер
COPY --chown=appuser:appgroup . .

# Открываем порт, на котором работает приложение
EXPOSE 10386

# Команда для запуска приложения
CMD ["node", "server.js"]
