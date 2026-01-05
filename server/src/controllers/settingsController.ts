import type { Request, Response } from "express";
import SettingsService from "../services/settingsService.ts";
import type SettingsDTO from "../DTO/SettingsDTO.ts";
import type { CustomRequest } from "../types/Expres.ts";
import type { UserPayload } from "../types/Payloads.ts";

class SettingsController {
  /**
   * @openapi
   * /settings/{id}:
   *   get:
   *     tags:
   *       - Settings
   *     summary: Получить настройки пользователя по ID
   *     description: Возвращает настройки пользователя или null если настройки не найдены
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID пользователя
   *         example: "507f1f77bcf86cd799439011"
   *     responses:
   *       200:
   *         description: Настройки пользователя
   *         content:
   *           application/json:
   *             schema:
   *               oneOf:
   *                 - $ref: '#/components/schemas/SettingsDTO'
   *                 - type: "null"
   *               examples:
   *                 withSettings:
   *                   value:
   *                     language: "en"
   *                     work_time: "45"
   *                     rest_time: "15"
   *                 noSettings:
   *                   value: null
   *       400:
   *         description: Неверный формат ID
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "неверный тип id пользователя"
   *                 status:
   *                   type: number
   *                   example: 400
   *                 errors:
   *                   type: array
   *                   items:
   *                     type: string
   *                   example: []
   *                 type:
   *                   type: string
   *                   nullable: true
   */
  async getSettingsById(req: Request, res: Response) {
    const userId = req.params.id;
    const settings = await SettingsService.getSettingsById(userId);
    res.status(200).json(settings);
  }

  /**
   * @openapi
   * /settings/{id}:
   *   post:
   *     tags:
   *       - Settings
   *     summary: Создать настройки для пользователя (если отсутствуют)
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: MongoDB ObjectId пользователя
   *         example: "65f1a2b3c4d5e6f7g8h9i0k2"
   *     responses:
   *       200:
   *         description: Настройки успешно созданы
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/SettingsDTO'
   *             examples:
   *               created:
   *                 value:
   *                   language: "en"
   *                   work_time: "45"
   *                   rest_time: "15"
   *       400:
   *         description: Неверный формат ID
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "неверный тип id пользователя"
   *                 status:
   *                   type: number
   *                   example: 400
   *                 errors:
   *                   type: array
   *                   items:
   *                     type: string
   *                   example: []
   *                 type:
   *                   type: string
   *                   nullable: true
   *       401:
   *         description: Неавторизован
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UnauthorizedError'
   *       500:
   *         description: Ошибка сервера
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "произошла ошибка при создании настроек"
   */
  async createSettings(req: Request, res: Response) {
    const userId = req.params.id;
    const createdSettings = await SettingsService.createSettings(userId);
    res.status(200).json(createdSettings);
  }

  /**
   * @openapi
   * /settings:
   *   patch:
   *     tags:
   *       - Settings
   *     summary: Обновить настройки текущего пользователя
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SettingsDTO'
   *     responses:
   *       200:
   *         description: Настройки успешно обновлены
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/SettingsDTO'
   *             examples:
   *               updated:
   *                 value:
   *                   language: "ru"
   *                   work_time: "50"
   *                   rest_time: "10"
   *       400:
   *         description: Ошибка валидации данных
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "ошибка валидации"
   *                 status:
   *                   type: number
   *                   example: 400
   *                 errors:
   *                   type: array
   *                   items:
   *                     type: object
   *                   example: []
   *                 type:
   *                   type: string
   *                   nullable: true
   *       401:
   *         description: Неавторизован (отсутствует или невалидный токен)
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UnauthorizedError'
   *       404:
   *         description: Настройки не найдены
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiError'
   *             examples:
   *               notFound:
   *                 value:
   *                   message: "Настройки не найдены"
   *                   status: 404
   *                   errors: []
   *                   type: null
   */
  async setSettings(req: Request, res: Response) {
    const userId = ((req as CustomRequest).user as UserPayload)._id;
    const settingsDTO: SettingsDTO = req.body;
    const changedSettings = await SettingsService.setSettings(
      settingsDTO,
      userId,
    );
    res.status(200).json(changedSettings);
  }
}

export default new SettingsController();
