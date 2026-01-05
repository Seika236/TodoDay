import type { Request, Response } from "express";
import AuthService from "../services/authService.ts";
import authService from "../services/authService.ts";
import type UserDTO from "../DTO/UserDTO.ts";
import { generateDiscordAuthUrl } from "../utils/generateDiscordAuthUrl.ts";
import { nanoid } from "nanoid/non-secure";

/**
 * @swagger
 * tags:
 * name: Auth
 * description: Управление аутентификацией
 */
class AuthController {
  constructor() {
    this.authorization = this.authorization.bind(this);
    this.login = this.login.bind(this);
    this.refresh = this.refresh.bind(this);
    this.confirmEmail = this.confirmEmail.bind(this);
  }

  /**
   * @openapi
   * /auth/login:
   *   post:
   *     tags:
   *       - Auth
   *     summary: Вход в систему
   *     description: Аутентификация пользователя по email и паролю
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [email, password]
   *             properties:
   *               email:
   *                 type: string
   *                 format: email
   *                 example: "user@example.com"
   *               password:
   *                 type: string
   *                 format: password
   *                 example: "securePassword123"
   *     responses:
   *       200:
   *         description: Успешный вход в систему
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/LoginResponse'
   *             examples:
   *               success:
   *                 value:
   *                   user:
   *                     _id: "507f1f77bcf86cd799439011"
   *                     email: "user@example.com"
   *                     name: "Иван"
   *                     surname: "Иванов"
   *                     activateLink: "abc123"
   *                     is_activate: true
   *                     profile_img: null
   *                     completed_tasks: 15
   *                     all_time: 3600
   *                   refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   *                   accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   *                   settings:
   *                     theme: "light"
   *                     notifications: true
   *         headers:
   *           Set-Cookie:
   *             schema:
   *               type: string
   *               example: "refreshToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; Max-Age=2592000000; HttpOnly"
   *       400:
   *         description: Неверный запрос
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *       401:
   *         description: Неверные учетные данные
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "Неверный email или пароль"
   *                 status:
   *                   type: integer
   *                   example: 401
   */
  async login(req: Request, res: Response) {
    const body: UserDTO = req.body;
    const response = await AuthService.login(body);
    res.cookie("refreshToken", response.refreshToken, {
      maxAge: 1000 * 30 * 24 * 60 * 60,
      httpOnly: true,
    });
    res.status(200).json(response);
  }

  /**
   * @openapi
   * /auth/authorization:
   *   post:
   *     tags:
   *       - Auth
   *     summary: Регистрация нового пользователя
   *     description: |
   *       Создание новой учетной записи пользователя.
   *       После успешной регистрации возвращает данные пользователя, токены и устанавливает refreshToken в cookies.
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *               - password
   *               - name
   *             properties:
   *               email:
   *                 type: string
   *                 format: email
   *                 example: "user@example.com"
   *                 description: Email для регистрации
   *               password:
   *                 type: string
   *                 format: password
   *                 example: "SecurePass123!"
   *                 description: Пароль пользователя (минимум 8 символов)
   *               name:
   *                 type: string
   *                 example: "Иван"
   *                 description: Имя пользователя
   *     responses:
   *       200:
   *         description: |
   *           Пользователь успешно зарегистрирован и авторизован.
   *           Refresh токен установлен в HTTP-only cookies.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 user:
   *                   $ref: '#/components/schemas/UserPayload'
   *                 refreshToken:
   *                   type: string
   *                   description: Refresh токен (также установлен в cookies)
   *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1..."
   *                 accessToken:
   *                   type: string
   *                   description: Access токен для авторизации запросов
   *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1..."
   *                 settings:
   *                   $ref: '#/components/schemas/SettingsDTO'
   *             examples:
   *               success:
   *                 value:
   *                   user:
   *                     _id: "507f1f77bcf86cd799439011"
   *                     email: "user@example.com"
   *                     name: "Иван"
   *                     surname: null
   *                     activateLink: "abc123-def456-ghi789"
   *                     is_activate: false
   *                     profile_img: null
   *                     completed_tasks: 0
   *                     all_time: 0
   *                   refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1..."
   *                   accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1..."
   *                   settings:
   *                     theme: "light"
   *                     notifications: true
   *         headers:
   *           Set-Cookie:
   *             schema:
   *               type: string
   *               example: "refreshToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; Max-Age=2592000000; HttpOnly; Path=/"
   *             description: |
   *               HTTP-only cookie с refresh токеном.
   *               Максимальный возраст - 30 дней.
   *       400:
   *         description: Ошибка валидации данных
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               validationError:
   *                 value:
   *                   message: "ошибка валидации"
   *                   status: 400
   *                   errors: [
   *                     {
   *                       field: "email",
   *                       message: "Некорректный email"
   *                     },
   *                     {
   *                       field: "password",
   *                       message: "Пароль должен содержать минимум 8 символов"
   *                     }
   *                   ]
   *                   type: null
   *       500:
   *         description: Внутренняя ошибка сервера
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   */
  async authorization(req: Request, res: Response) {
    const data: UserDTO = req.body;
    const response = await AuthService.authorization(data);
    res.cookie("refreshToken", response.refreshToken, {
      maxAge: 1000 * 30 * 24 * 60 * 60,
      httpOnly: true,
    });
    res.status(200).json(response);
  }

  /**
   * @openapi
   * /auth/authorization/discord:
   *   get:
   *     tags:
   *       - Auth
   *       - OAuth
   *     summary: Перенаправление на Discord OAuth
   *     description: |
   *       Генерирует URL для авторизации через Discord и устанавливает защищенный state параметр в cookies.
   *       Используется как первый шаг OAuth2 flow для Discord.
   *     responses:
   *       200:
   *         description: |
   *           Успешно сгенерирован URL для перенаправления на Discord OAuth.
   *           State параметр установлен в signed cookies для защиты от CSRF атак.
   *         content:
   *           application/json:
   *             schema:
   *               type: string
   *               format: uri
   *               example: "https://discord.com/api/oauth2/authorize?client_id=1234567890&redirect_uri=https%3A%2F%2Fapi.example.com%2Fauth%2Fdiscord%2Fcallback&response_type=code&scope=identify%20email&state=abc123def456"
   *             examples:
   *               discordAuthUrl:
   *                 value: "https://discord.com/api/oauth2/authorize?client_id=1234567890&redirect_uri=https%3A%2F%2Fapi.example.com%2Fauth%2Fdiscord%2Fcallback&response_type=code&scope=identify%20email&state=abc123def456"
   *         headers:
   *           Set-Cookie:
   *             schema:
   *               type: string
   *               example: "stateParam=abc123def456; Max-Age=300; Path=/; HttpOnly; Signed"
   *             description: |
   *               Подписанный cookie с state параметром для защиты от CSRF.
   *               Действует 5 минут.
   *       500:
   *         description: Ошибка при генерации URL для Discord OAuth
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               serverError:
   *                 value:
   *                   message: "Ошибка при генерации URL авторизации Discord"
   *                   status: 500
   *                   errors: []
   *                   type: null
   *     security: []
   *     parameters:
   *       - in: query
   *         name: redirect_uri
   *         required: false
   *         schema:
   *           type: string
   *           format: uri
   *         description: Кастомный URI для перенаправления после авторизации (опционально)
   *         example: "https://myapp.com/dashboard"
   */
  discordRedirect(req: Request, res: Response) {
    const stateParam = nanoid();
    const redirectURL = generateDiscordAuthUrl(stateParam);
    res.cookie("stateParam", stateParam, {
      maxAge: 1000 * 60 * 5,
      signed: true,
    });
    res.json(redirectURL);
  }

  /**
   * @openapi
   * /auth/authorization/discord:
   *   post:
   *     tags:
   *       - Auth
   *       - OAuth
   *     summary: Завершение OAuth2 авторизации через Discord
   *     description: |
   *       Второй шаг OAuth2 flow для Discord.
   *       Обмен authorization code на access token и создание/авторизация пользователя.
   *       Проверяет state параметр для защиты от CSRF атак.
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - code
   *               - state
   *             properties:
   *               code:
   *                 type: string
   *                 description: "Authorization code полученный от Discord OAuth"
   *                 example: "AQBcT8pZ6q7x9w0v1y2z3a4b5c6d7e8f9"
   *               state:
   *                 type: string
   *                 description: "State параметр из запроса к Discord OAuth"
   *                 example: "abc123def456"
   *     responses:
   *       200:
   *         description: |
   *           Успешная авторизация через Discord.
   *           Пользователь создан/найден, токены сгенерированы.
   *           Refresh токен установлен в HTTP-only cookies.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ReturnType'
   *             examples:
   *               success:
   *                 value:
   *                   user:
   *                     _id: "507f1f77bcf86cd799439011"
   *                     email: "discorduser@example.com"
   *                     name: "DiscordUser"
   *                     surname: null
   *                     activateLink: null
   *                     is_activate: true
   *                     profile_img: "https://cdn.discordapp.com/avatars/1234567890/abcdef123456.png"
   *                     completed_tasks: 0
   *                     all_time: 0
   *                   refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   *                   accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   *                   settings:
   *                     theme: "dark"
   *                     notifications: true
   *         headers:
   *           Set-Cookie:
   *             schema:
   *               type: string
   *               example: "refreshToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; Max-Age=2592000000; HttpOnly; Path=/"
   *             description: HTTP-only cookie с refresh токеном (30 дней)
   *       400:
   *         description: |
   *           Неверный или истекший authorization code
   *           Некорректный запрос
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               invalidCode:
   *                 value:
   *                   message: "Неверный или истекший authorization code"
   *                   status: 400
   *                   errors: []
   *                   type: null
   *       401:
   *         description: Ошибка авторизации в Discord
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *       500:
   *         description: Ошибка сервера при обработке OAuth
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *     security: []
   */
  async discordAuthorization(req: Request, res: Response) {
    const body: { code: string; state: string } = req.body;
    const { stateParam } = req.signedCookies;

    if (body.state !== stateParam) {
      throw res
        .status(422)
        .json({ message: "ошибка угроза csrf атаки", errors: [] });
    }
    const response = await authService.discordAuthorization(body.code);
    res.cookie("refreshToken", response.refreshToken, {
      maxAge: 1000 * 30 * 24 * 60 * 60,
      httpOnly: true,
    });
    res.status(200).json(response);
  }

  /**
   * @openapi
   * /auth/refresh:
   *   post:
   *     tags:
   *       - Auth
   *     summary: Обновление access токена
   *     description: |
   *       Обновляет пару access/refresh токенов по имеющемуся refresh токену.
   *       Refresh токен должен быть передан в cookies.
   *       Возвращает новый refresh токен и устанавливает его в cookies.
   *     responses:
   *       200:
   *         description: |
   *           Токены успешно обновлены.
   *           Новый refresh токен установлен в HTTP-only cookies.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ReturnType'
   *             examples:
   *               success:
   *                 value:
   *                   user:
   *                     _id: "507f1f77bcf86cd799439011"
   *                     email: "user@example.com"
   *                     name: "Иван"
   *                     surname: "Иванов"
   *                     activateLink: null
   *                     is_activate: true
   *                     profile_img: null
   *                     completed_tasks: 15
   *                     all_time: 3600
   *                   refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   *                   accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   *                   settings:
   *                     theme: "light"
   *                     notifications: true
   *         headers:
   *           Set-Cookie:
   *             schema:
   *               type: string
   *               example: "refreshToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; Max-Age=2592000000; HttpOnly; Path=/"
   *             description: HTTP-only cookie с новым refresh токеном (30 дней)
   *       401:
   *         description: |
   *           Недействительный, истекший или отсутствующий refresh токен.
   *           Возможные типы ошибок:
   *           - INVALIDACCESSTOKEN - недействительный токен
   *           - REFRESHEXCEPTION - ошибка при обновлении токена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               invalidToken:
   *                 summary: Недействительный refresh токен
   *                 value:
   *                   message: "Недействительный refresh токен"
   *                   status: 401
   *                   errors: []
   *                   type: "INVALIDACCESSTOKEN"
   *               refreshException:
   *                 summary: Ошибка при обновлении токена
   *                 value:
   *                   message: "Ошибка при обновлении токена"
   *                   status: 401
   *                   errors: []
   *                   type: "REFRESHEXCEPTION"
   *               expiredToken:
   *                 summary: Истекший refresh токен
   *                 value:
   *                   message: "Refresh токен истек"
   *                   status: 401
   *                   errors: []
   *                   type: null
   *       400:
   *         description: Refresh токен не предоставлен
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               noToken:
   *                 value:
   *                   message: "Refresh токен не найден в cookies"
   *                   status: 400
   *                   errors: []
   *                   type: null
   *     parameters:
   *       - in: cookie
   *         name: refreshToken
   *         required: true
   *         schema:
   *           type: string
   *         description: Refresh токен из cookies (HTTP-only)
   *         example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  async refresh(req: Request, res: Response) {
    const cookie = req.cookies;
    const response = await AuthService.refresh(cookie.refreshToken);
    res.cookie("refreshToken", response.refreshToken, {
      maxAge: 1000 * 30 * 24 * 60 * 60,
      httpOnly: true,
    });
    res.status(200).json(response);
  }

  /**
   * @openapi
   * /auth/logout:
   *   post:
   *     tags:
   *       - Auth
   *     summary: Выход из системы (инвалидация токена)
   *     description: |
   *       Инвалидирует refresh токен и удаляет его из cookies.
   *       Используется для безопасного выхода из системы.
   *     responses:
   *       200:
   *         description: |
   *           Успешный выход из системы.
   *           Refresh токен инвалидирован на сервере и удален из cookies клиента.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 acknowledged:
   *                   type: boolean
   *                   example: true
   *                   description: "Подтверждение операции MongoDB"
   *                 deletedCount:
   *                   type: integer
   *                   example: 1
   *                   description: "Количество удаленных документов"
   *             examples:
   *               success:
   *                 value:
   *                   acknowledged: true
   *                   deletedCount: 1
   *         headers:
   *           Set-Cookie:
   *             schema:
   *               type: string
   *               example: "refreshToken=; Max-Age=0; Path=/; HttpOnly; Expires=Thu, 01 Jan 1970 00:00:00 GMT"
   *             description: "Refresh токен удален из cookies"
   *       204:
   *         description: "Токен не найден или уже был удален (No Content)"
   *         headers:
   *           Set-Cookie:
   *             schema:
   *               type: string
   *               example: "refreshToken=; Max-Age=0; Path=/; HttpOnly; Expires=Thu, 01 Jan 1970 00:00:00 GMT"
   *       401:
   *         description: Недействительный refresh токен
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               invalidToken:
   *                 value:
   *                   message: "Недействительный refresh токен"
   *                   status: 401
   *                   errors: []
   *                   type: "INVALIDACCESSTOKEN"
   *       400:
   *         description: Refresh токен не предоставлен
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               noToken:
   *                 value:
   *                   message: "Refresh токен не найден в cookies"
   *                   status: 400
   *                   errors: []
   *                   type: null
   *     parameters:
   *       - in: cookie
   *         name: refreshToken
   *         required: true
   *         schema:
   *           type: string
   *         description: Refresh токен для инвалидации
   *         example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  async logout(req: Request, res: Response) {
    const cookie = req.cookies;
    const removedToken = await AuthService.logout(cookie.refreshToken);
    res.clearCookie("refreshToken");
    res.json(removedToken);
  }

  /**
   * @openapi
   * /auth/activate/:link/{link}:
   *   get:
   *     tags:
   *       - Auth
   *     summary: Подтверждение email адреса
   *     description: |
   *       Активация учетной записи пользователя по ссылке подтверждения email.
   *       Обычно вызывается при переходе по ссылке из письма подтверждения.
   *     parameters:
   *       - in: path
   *         name: link
   *         required: true
   *         schema:
   *           type: string
   *         description: |
   *           Уникальная ссылка активации, отправленная на email пользователя.
   *           Обычно это UUID или хэш.
   *         example: "abc123-def456-ghi789"
   *     responses:
   *       200:
   *         description: |
   *           Email успешно подтвержден.
   *           Учетная запись пользователя активирована.
   *           Возвращает пустой ответ со статусом 200.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               description: Пустой объект (no content)
   *               example: {}
   *       400:
   *         description: |
   *           Неверная, истекшая или уже использованная ссылка активации.
   *           Возможные причины:
   *           - Ссылка не найдена в базе данных
   *           - Ссылка истекла (время жизни превышено)
   *           - Email уже был подтвержден ранее
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               invalidLink:
   *                 summary: Неверная ссылка активации
   *                 value:
   *                   message: "Неверная ссылка активации"
   *                   status: 400
   *                   errors: []
   *                   type: null
   *               expiredLink:
   *                 summary: Ссылка активации истекла
   *                 value:
   *                   message: "Ссылка активации истекла"
   *                   status: 400
   *                   errors: []
   *                   type: null
   *               alreadyConfirmed:
   *                 summary: Email уже подтвержден
   *                 value:
   *                   message: "Email уже подтвержден"
   *                   status: 400
   *                   errors: []
   *                   type: null
   *       500:
   *         description: Ошибка сервера при подтверждении email
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *     security: []
   *     operationId: confirmEmail
   */
  async confirmEmail(req: Request, res: Response) {
    const params = req.params;
    await AuthService.confirmEmail(params?.link);
    res.status(200).json();
  }

  /**
   * @openapi
   * /auth/resend:
   *   post:
   *     tags:
   *       - Auth
   *     summary: Повторная отправка письма подтверждения email
   *     description: |
   *       Отправляет повторное письмо с ссылкой для подтверждения email.
   *       Используется, когда:
   *       - Пользователь не получил первое письмо
   *       - Ссылка подтверждения истекла
   *       - Пользователь хочет получить новую ссылку
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *             properties:
   *               email:
   *                 type: string
   *                 format: email
   *                 description: "Email адрес для повторной отправки письма подтверждения"
   *                 example: "user@example.com"
   *     responses:
   *       200:
   *         description: |
   *           Письмо с подтверждением успешно отправлено.
   *           Возвращает текстовое сообщение об успехе.
   *         content:
   *           text/plain:
   *             schema:
   *               type: string
   *               example: "письмо отправлено"
   *             examples:
   *               success:
   *                 value: "письмо отправлено"
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "письмо отправлено"
   *                 success:
   *                   type: boolean
   *                   example: true
   *                 timestamp:
   *                   type: string
   *                   format: date-time
   *                   example: "2024-01-15T10:30:00Z"
   *       400:
   *         description: |
   *           Ошибка валидации или некорректный запрос.
   *           Возможные причины:
   *           - Некорректный формат email
   *           - Email уже подтвержден
   *           - Слишком частые запросы на отправку писем
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               invalidEmail:
   *                 summary: Некорректный формат email
   *                 value:
   *                   message: "Некорректный формат email адреса"
   *                   status: 400
   *                   errors: [
   *                     {
   *                       field: "email",
   *                       message: "Введите корректный email адрес"
   *                     }
   *                   ]
   *                   type: null
   *               alreadyVerified:
   *                 summary: Email уже подтвержден
   *                 value:
   *                   message: "Email адрес уже подтвержден"
   *                   status: 400
   *                   errors: []
   *                   type: null
   *               rateLimit:
   *                 summary: Слишком много запросов
   *                 value:
   *                   message: "Слишком много запросов на отправку писем. Попробуйте позже"
   *                   status: 400
   *                   errors: []
   *                   type: null
   *       404:
   *         description: Пользователь с таким email не найден
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               userNotFound:
   *                 value:
   *                   message: "Пользователь с таким email не найден"
   *                   status: 404
   *                   errors: []
   *                   type: null
   *       500:
   *         description: Ошибка отправки email
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               emailError:
   *                 value:
   *                   message: "Ошибка при отправке письма подтверждения"
   *                   status: 500
   *                   errors: []
   *                   type: null
   *     security: []
   *     operationId: resendVerificationEmail
   */
  async resendVerificationEmail(req: Request, res: Response) {
    const body: { email: string } = req.body;
    await AuthService.resendVerificationEmail(body.email);
    res.status(200).json("письмо отправлено");
  }
}
export default new AuthController();
