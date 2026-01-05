# 🍅 Pomodoro Task Manager

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css)
![Express](https://img.shields.io/badge/Express-5.1-000000?logo=express)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=flat&logo=mongodb&logoColor=white)

Современное веб-приложение для управления задачами по методу **Pomodoro**. Позволяет эффективно разделять рабочее время на циклы концентрации и отдыха, сохраняя продуктивность в течение всего дня.

---

## 🚀 Основные возможности

* **⏲ Метод Pomodoro:** Полностью настраиваемые интервалы работы и отдыха.
* **🗂 Управление задачами:** Создание, редактирование и группировка задач в удобные списки (**Todo Groups**).
* **🔐 Безопасная авторизация:** * Защищенные роуты и JWT-аутентификация.
    * Интеграция с **Discord OAuth** для быстрого входа.
* **📖 API Документация:** Интерактивная песочница **Swagger/OpenAPI**
* **🎨 Адаптивный дизайн:** Интерфейс построен на базе **Tailwind CSS 4**, идеально работает на мобильных устройствах.

---

## 🛠 Технологический стек

### Frontend
- **Framework:** React 19 + Vite
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS 4
- **Routing:** React Router 7
- **Validation:** React Hook Form + Zod

### Backend
- **Runtime:** Node.js (Express 5.1)
- **Language:** TypeScript
- **Database:** MongoDB (Mongoose)
- **Security:** JWT, Bcrypt
- **File Storage:** Multer
- **Documentation:** Swagger UI

### Infrastructure
- **Containerization:** Docker, Docker Compose
- **Web Server:** Nginx (Reverse Proxy)

---

## 🚦 Быстрый запуск

Для запуска проекта вам понадобится установленный **Docker** и **Docker Compose**.

### 1. Клонирование репозитория и запуск приложения
```bash
git clone [https://github.com/your-username/pomodoro-task-manager.git](https://github.com/your-username/pomodoro-task-manager.git)
# После перейдите к примеру для заполнения 
# .production.env в файл server/.expemple.env
Вариант А:  запуск через Docker (опционально)
docker compose up --build
# клиент будет доступен по http://localhost:80/

Вариант Б: Локальный запуск

Запуск Backend:
cd server
npm install
npm run dev

Запуск Frontend:
cd client
npm install
npm run dev