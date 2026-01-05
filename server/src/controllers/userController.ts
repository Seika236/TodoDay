import type { NextFunction, Request, Response } from "express";
import UserService from "../services/userService.ts";
import { Types } from "mongoose";
import ApiError from "../exceptions/api-error.ts";
import type { CustomRequest } from "../types/Expres.js";
import type { UserPayload } from "../types/Payloads.js";
import { fileFilter, storage } from "../config/multer.config.ts";
import multer from "multer";

export const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
  },
});

class UserController {
  /**
   * @openapi
   * /users/{id}:
   *   get:
   *     tags:
   *       - Users
   *     summary: Получить пользователя по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: Валидный MongoDB ObjectId
   *         example: "65f1a2b3c4d5e6f7g8h9i0j1"
   *     responses:
   *       200:
   *         description: Пользователь найден
   *         content:
   *           application/json:
   *             schema:
   *       400:
   *         description: Неверный формат ID
   *         content:
   *           application/json:
   *             schema:
   *       401:
   *         description: Неавторизован
   *         content:
   *           application/json:
   *             schema:
   */
  async getUserById(req: Request, res: Response, next: NextFunction) {
    const userId = req.params.id;
    if (typeof userId === "string" && !Types.ObjectId.isValid(userId)) {
      throw ApiError.BADREQUEST("неверный тип id пользователя");
    }
    const userObjectId = new Types.ObjectId(userId);
    const user = await UserService.getUserById(String(userObjectId));
    res.json(user);
  }

  /**
   * @openapi
   * /users:
   *   get:
   *     tags:
   *       - Users
   *     summary: Получить список всех пользователей
   *     responses:
   *       200:
   *         description: Список пользователей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/User'
   *       401:
   *         description: Неавторизован
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UnauthorizedError'
   */
  async getAllUsers(req: Request, res: Response, nest: NextFunction) {
    const userList = await UserService.getAllUsers();
    res.json(userList);
  }

  /**
   * @openapi
   * /user/change-settings:
   *   patch:
   *     tags:
   *       - Users
   *     summary: Изменить настройки пользователя с загрузкой аватарки
   *     description: |
   *       Изменяет данные пользователя с возможностью загрузки изображения.
   *       Поддерживает multipart/form-data для загрузки файлов.
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         multipart/form-data:
   *           schema:
   *             type: object
   *             properties:
   *               image:
   *                 type: string
   *                 format: binary
   *                 description: "Файл изображения для аватарки (опционально)"
   *               name:
   *                 type: string
   *                 description: "Имя пользователя (опционально)"
   *                 example: "Иван"
   *               surname:
   *                 type: string
   *                 description: "Фамилия пользователя (опционально)"
   *                 example: "Иванов"
   *     responses:
   *       200:
   *         description: Настройки пользователя успешно изменены
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 _id:
   *                   type: string
   *                   example: "507f1f77bcf86cd799439011"
   *                 email:
   *                   type: string
   *                   example: "user@example.com"
   *                 name:
   *                   type: string
   *                   example: "Иван"
   *                 surname:
   *                   type: string
   *                   example: "Иванов"
   *                 profile_img:
   *                   type: string
   *                   example: "avatar_123.jpg"
   *                 completed_tasks:
   *                   type: integer
   *                   example: 15
   *                 all_time:
   *                   type: integer
   *                   example: 3600
   *             examples:
   *               success:
   *                 value:
   *                   _id: "507f1f77bcf86cd799439011"
   *                   email: "user@example.com"
   *                   name: "Иван"
   *                   surname: "Иванов"
   *                   profile_img: "avatar_123.jpg"
   *                   completed_tasks: 15
   *                   all_time: 3600
   *       400:
   *         description: |
   *           Ошибка загрузки файла или валидации данных.
   *           Возможные ошибки Multer:
   *           - Файл слишком большой
   *           - Неподдерживаемый формат файла
   *           - Ошибка загрузки файла
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "File too large"
   *       401:
   *         description: Неавторизован
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "Необходима авторизация"
   */
  async changeUserSettings(req: Request, res: Response, nest: NextFunction) {
    upload.single("image")(req, res, async (err) => {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ message: err.message });
      } else if (err) {
        return res.status(400).json({ message: err.message });
      }

      const body = req.body;
      const userId = ((req as CustomRequest).user as UserPayload)._id;
      const changedUser = await UserService.changeUserSettings(
        userId,
        body,
        req.file?.filename,
      );
      res.json(changedUser);
    });
  }
}

export default new UserController();
