import type { Request, Response } from "express";
import ApiError from "../exceptions/api-error.ts";
import type { CustomRequest } from "../types/Expres.ts";
import type { UserPayload } from "../types/Payloads.ts";
import type TodoGroupDTO from "../DTO/TodoGroupDTO.ts";
import TodoGroupService from "../services/todoGroupService.ts";
import type { RenameTodoGroupDto } from "../types/TodoGroup.ts";

interface GetAllTodoGroupsQuery {
  page?: number;
  limit?: number;
}

class TodoGroupController {
  /**
   * @openapi
   * /todo-groups/{id}:
   *   get:
   *     tags:
   *       - TodoGroups
   *     summary: Получить группу задач по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: Валидный MongoDB ObjectId группы задач
   *         example: "65f1a2b3c4d5e6f7g8h9i0j1"
   *     responses:
   *       200:
   *         description: Группа задач найдена
   *         content:
   *           application/json:
   *             schema:
   *               oneOf:
   *                 - type: object
   *                   properties:
   *                     id:
   *                       type: string
   *                       example: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                     user_id:
   *                       type: string
   *                       example: "507f1f77bcf86cd799439011"
   *                     name:
   *                       type: string
   *                       example: "Рабочие задачи"
   *                 - type: "null"
   *               examples:
   *                 withGroup:
   *                   value:
   *                     id: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                     user_id: "507f1f77bcf86cd799439011"
   *                     name: "Рабочие задачи"
   *                 noGroup:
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
  async getTodoGroup(req: Request, res: Response) {
    const groupId = req.params.id;
    if (typeof groupId !== "string") {
      throw ApiError.BADREQUEST("неверный тип id пользователя");
    }
    const group = await TodoGroupService.getTodoGroup(groupId);
    res.status(200).json(group);
  }

  /**
   * @openapi
   * /todo-groups:
   *   get:
   *     tags:
   *       - TodoGroups
   *     summary: Получить список всех групп задач
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *         description: Номер страницы (пагинация)
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *         description: Количество элементов на странице
   *     responses:
   *       200:
   *         description: Список групп задач
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 groups:
   *                   type: array
   *                   items:
   *                     type: object
   *                     properties:
   *                       id:
   *                         type: string
   *                         example: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                       user_id:
   *                         type: string
   *                         example: "507f1f77bcf86cd799439011"
   *                       name:
   *                         type: string
   *                         example: "Рабочие задачи"
   *                   description: Массив групп задач (может быть пустым)
   *                 total:
   *                   type: integer
   *                   description: Общее количество групп (опционально)
   *                   example: 5
   *               examples:
   *                 withGroups:
   *                   value:
   *                     groups:
   *                       - id: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                         user_id: "507f1f77bcf86cd799439011"
   *                         name: "Рабочие задачи"
   *                       - id: "75g2b4c5d6e7f8h9i0j1k2l3"
   *                         user_id: "507f1f77bcf86cd799439011"
   *                         name: "Личные задачи"
   *                     total: 2
   *                 emptyGroups:
   *                   value:
   *                     groups: []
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
  async getAllTodoGroups(req: Request, res: Response) {
    const query = req.query as GetAllTodoGroupsQuery;
    const userId: string = ((req as CustomRequest).user as UserPayload)._id;
    const allTodoGroups = await TodoGroupService.getAllTodoGroups({
      userId: userId,
      ...query,
    });
    res.status(200).json(allTodoGroups);
  }

  /**
   * @openapi
   * /todo-groups:
   *   post:
   *     tags:
   *       - TodoGroups
   *     summary: Создать новую группу задач
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/TodoGroupDTO'
   *     responses:
   *       200:
   *         description: Группа задач успешно создана
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 id:
   *                   type: string
   *                   example: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                 user_id:
   *                   type: string
   *                   example: "507f1f77bcf86cd799439011"
   *                 name:
   *                   type: string
   *                   example: "Новая группа задач"
   *             examples:
   *               created:
   *                 value:
   *                   id: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                   user_id: "507f1f77bcf86cd799439011"
   *                   name: "Новая группа задач"
   *       400:
   *         description: Ошибка валидации или бизнес-логики
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "произошла ошибка при обработке запроса, пожалуйста повторите попытку позже"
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
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "Необходима авторизация"
   */
  async createTodoGroup(req: Request, res: Response) {
    const todoDTO: TodoGroupDTO = req.body;
    const userId: string = ((req as CustomRequest).user as UserPayload)._id;
    const todoGroup = await TodoGroupService.createTodoGroup(todoDTO, userId);
    res.status(200).json(todoGroup);
  }

  /**
   * @openapi
   * /todo-groups/rename:
   *   patch:
   *     tags:
   *       - TodoGroups
   *     summary: Переименовать группу задач
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - id
   *               - name
   *             properties:
   *               id:
   *                 type: string
   *                 description: ID группы задач для переименования
   *                 example: "65f1a2b3c4d5e6f7g8h9i0j1"
   *               name:
   *                 type: string
   *                 description: Новое название группы задач
   *                 example: "Переименованная группа"
   *     responses:
   *       200:
   *         description: Группа задач успешно переименована
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/TodoGroupReturnType'
   *             examples:
   *               renamed:
   *                 value:
   *                   id: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                   user_id: "507f1f77bcf86cd799439011"
   *                   name: "Переименованная группа"
   *       400:
   *         description: Ошибка валидации или бизнес-логики
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "произошла ошибка при обработке запроса, пожалуйста повторите попытку позже"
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
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "Необходима авторизация"
   */
  async renameTodoGroup(req: Request, res: Response) {
    const todoGroup: RenameTodoGroupDto = req.body;
    const renamedTodoGroup = await TodoGroupService.renameTodoGroup(todoGroup);
    res.status(200).json(renamedTodoGroup);
  }

  /**
   * @openapi
   * /todo-groups/{id}:
   *   delete:
   *     tags:
   *       - TodoGroups
   *     summary: Удалить группу задач по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: Валидный MongoDB ObjectId группы задач
   *         example: "65f1a2b3c4d5e6f7g8h9i0j1"
   *     responses:
   *       200:
   *         description: Группа задач успешно удалена
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 acknowledged:
   *                   type: boolean
   *                   example: true
   *                 deletedCount:
   *                   type: integer
   *                   example: 1
   *             examples:
   *               success:
   *                 value:
   *                   acknowledged: true
   *                   deletedCount: 1
   *               notFound:
   *                 value:
   *                   acknowledged: true
   *                   deletedCount: 0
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
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "Необходима авторизация"
   */
  async deleteTodoGroup(req: Request, res: Response) {
    const todoGroupId = req.params.id;
    const todoGroup = await TodoGroupService.deleteTodoGroup(todoGroupId);
    res.status(200).json(todoGroup);
  }
}

export default new TodoGroupController();
