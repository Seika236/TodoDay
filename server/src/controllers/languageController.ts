import type { Request, Response } from "express";
import LanguageService from "../services/languageService.ts";

class LanguageController {
  /**
   * @openapi
   * /languages:
   *   get:
   *     tags:
   *       - Languages
   *     summary: Получить список всех доступных языков
   *     description: |
   *       Возвращает список всех языков, поддерживаемых системой.
   *       Каждый язык содержит id и название.
   *       Используется для выбора языка интерфейса пользователем.
   *     responses:
   *       200:
   *         description: Список языков успешно получен
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/LanguageDTO'
   *               example:
   *                 - id: "en"
   *                   name: "English"
   *                 - id: "ru"
   *                   name: "Русский"
   *                 - id: "es"
   *                   name: "Español"
   *                 - id: "fr"
   *                   name: "Français"
   *                 - id: "de"
   *                   name: "Deutsch"
   *             examples:
   *               fullList:
   *                 summary: Полный список языков
   *                 value:
   *                   - id: "en"
   *                     name: "English"
   *                   - id: "ru"
   *                     name: "Русский"
   *                   - id: "es"
   *                     name: "Español"
   *                   - id: "fr"
   *                     name: "Français"
   *                   - id: "de"
   *                     name: "Deutsch"
   *                   - id: "zh"
   *                     name: "中文"
   *                   - id: "ja"
   *                     name: "日本語"
   *                   - id: "ko"
   *                     name: "한국어"
   *       500:
   *         description: Ошибка сервера
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               serverError:
   *                 value:
   *                   message: "Ошибка при получении списка языков"
   *                   status: 500
   *                   errors: []
   *                   type: null
   *     operationId: getAllLanguages
   */
  async getAllLanguages(req: Request, res: Response) {
    const languages = await LanguageService.getAllLanguages();
    res.status(200).json(languages);
  }

  /**
   * @openapi
   * /languages:
   *   post:
   *     tags:
   *       - Languages
   *     summary: Создать новый язык
   *     description: |
   *       Создает новый язык в системе.
   *       Требуются права администратора.
   *       Используется для добавления поддержки новых языков в приложении.
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - name
   *             properties:
   *               name:
   *                 type: string
   *                 minLength: 2
   *                 maxLength: 50
   *                 description: "Название языка (например, 'English', 'Русский', 'Español')"
   *                 example: "日本語"
   *               id:
   *                 type: string
   *                 pattern: '^[a-z]{2}(-[A-Z]{2})?$'
   *                 description: |
   *                   Код языка по ISO 639-1 (опционально).
   *                   Если не указан, будет сгенерирован автоматически.
   *                   Примеры: 'en', 'ru', 'es-ES', 'zh-CN'
   *                 example: "ja"
   *               nativeName:
   *                 type: string
   *                 minLength: 2
   *                 maxLength: 50
   *                 description: "Название языка на этом языке"
   *                 example: "日本語"
   *               isActive:
   *                 type: boolean
   *                 description: "Активен ли язык по умолчанию"
   *                 default: true
   *                 example: true
   *     responses:
   *       201:
   *         description: Язык успешно создан
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/LanguageDTO'
   *             examples:
   *               success:
   *                 value:
   *                   id: "ja"
   *                   name: "日本語"
   *                   nativeName: "日本語"
   *                   isActive: true
   *                   createdAt: "2024-01-15T10:30:00Z"
   *                   updatedAt: "2024-01-15T10:30:00Z"
   *       200:
   *         description: Язык успешно создан (альтернативный статус)
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/LanguageDTO'
   *       500:
   *         description: Ошибка сервера при создании языка
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               serverError:
   *                 value:
   *                   message: "Ошибка при создании языка"
   *                   status: 500
   *                   errors: []
   *                   type: null
   *     operationId: createLanguage
   */
  async createLanguage(req: Request, res: Response) {
    const body: { name: string } = req.body;
    const language = await LanguageService.createLanguage(body.name);
    res.status(200).json(language);
  }
}

export default new LanguageController();
