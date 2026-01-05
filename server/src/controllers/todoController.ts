import type { Request, Response } from "express";
import ApiError from "../exceptions/api-error.ts";
import TodoService from "../services/todoService.ts";
import TodoDTO from "../DTO/TodoDTO.ts";
import type { CustomRequest } from "../types/Expres.ts";
import type { UserPayload } from "../types/Payloads.ts";
import type { ChangeTodoObj } from "../types/Todo.js";

interface CreateTodoQuery {
  groupId?: string;
  page?: string;
  limit?: string;
}

class TodoController {
  /**
   * @openapi
   * /todos/{id}:
   *   get:
   *     tags:
   *       - Todos
   *     summary: Получить задачу по ID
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
   *         description: Задача найдена
   *         content:
   *           application/json:
   *             schema:
   *               oneOf:
   *                 - $ref: '#/components/schemas/CreateTodoDTO'
   *                 - type: "null"
   *               examples:
   *                 withTodo:
   *                   value:
   *                     id: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                     user_id: "507f1f77bcf86cd799439011"
   *                     is_favorite: false
   *                     group_id: "group123"
   *                     title: "Изучить TypeScript"
   *                     description: "Пройди курс по TypeScript"
   *                     completed: false
   *                     created_at: 1672531200
   *                     deadline_at: 1672617600
   *                     updated_at: 1672531200
   *                 noTodo:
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
   *                   example: null
   *       401:
   *         description: Неавторизован
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UnauthorizedError'
   */
  async getTodoById(req: Request, res: Response) {
    const todoId = req.params.id;
    if (typeof todoId !== "string") {
      throw ApiError.BADREQUEST("неверный тип id пользователя");
    }
    const todo = await TodoService.getTodoById(todoId);
    res.status(200).json(todo);
  }

  /**
   * @openapi
   * /todos:
   *   get:
   *     tags:
   *       - Todos
   *     summary: Получить список всех задач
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
   *         description: Список задач
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 todos:
   *                   oneOf:
   *                     - type: array
   *                       items:
   *                         $ref: '#/components/schemas/CreateTodoDTO'
   *                     - type: "null"
   *                   description: Список задач или null
   *                 total:
   *                   type: integer
   *                   description: Общее количество задач (опционально)
   *               examples:
   *                 withTodos:
   *                   value:
   *                     todos:
   *                       - id: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                         user_id: "507f1f77bcf86cd799439011"
   *                         is_favorite: false
   *                         group_id: "group123"
   *                         title: "Изучить TypeScript"
   *                         description: "Пройди курс по TypeScript"
   *                         completed: false
   *                         created_at: 1672531200
   *                         deadline_at: 1672617600
   *                         updated_at: 1672531200
   *                       - id: "75g2b4c5d6e7f8h9i0j1k2l3"
   *                         user_id: "507f1f77bcf86cd799439011"
   *                         is_favorite: true
   *                         group_id: null
   *                         title: "Купить продукты"
   *                         description: "Молоко, хлеб, яйца"
   *                         completed: true
   *                         created_at: 1672531200
   *                         deadline_at: 1672617600
   *                         updated_at: 1672531200
   *                     total: 2
   *                 noTodos:
   *                   value:
   *                     todos: null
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
  async getAllTodo(req: Request, res: Response) {
    const query = req.query as CreateTodoQuery;
    const userId = ((req as CustomRequest).user as UserPayload)._id;
    const allTodos = await TodoService.getAllTodo({
      userId: userId,
      ...query,
    });
    res.status(200).json(allTodos);
  }

  /**
   * @openapi
   * /todos:
   *   post:
   *     tags:
   *       - Todos
   *     summary: Создать новую задачу
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/TodoDTO'
   *     responses:
   *       200:
   *         description: Задача успешно создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/CreateTodoDTO'
   *             examples:
   *               created:
   *                 value:
   *                   id: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                   user_id: "507f1f77bcf86cd799439011"
   *                   is_favorite: false
   *                   group_id: null
   *                   title: "Покупка продуктов"
   *                   description: "Купить хлеб, молоко и яйца"
   *                   completed: false
   *                   created_at: 1672531200
   *                   deadline_at: 234244444424
   *                   updated_at: 1672531200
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
  async createTodo(req: Request, res: Response) {
    const todoDTO: TodoDTO = req.body;
    const userId = ((req as CustomRequest).user as UserPayload)._id;
    const todo = await TodoService.createTodo(todoDTO, userId);
    res.status(200).json(todo);
  }

  /**
   * @openapi
   * /todos/{id}:
   *   delete:
   *     tags:
   *       - Todos
   *     summary: Удалить задачу по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: Валидный MongoDB ObjectId задачи
   *         example: "65f1a2b3c4d5e6f7g8h9i0j1"
   *     responses:
   *       200:
   *         description: Задача успешно удалена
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
  async deleteTodo(req: Request, res: Response) {
    const todoId = req.params.id;
    const todo = await TodoService.deleteTodo(todoId);
    res.status(200).json(todo);
  }

  /**
   * @openapi
   * /todos/change:
   *   patch:
   *     tags:
   *       - Todos
   *     summary: Изменить задачу
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ChangeTodoObj'
   *     responses:
   *       200:
   *         description: Задача успешно изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/CreateTodoDTO'
   *             examples:
   *               changed:
   *                 value:
   *                   id: "65f1a2b3c4d5e6f7g8h9i0j1"
   *                   user_id: "507f1f77bcf86cd799439011"
   *                   is_favorite: true
   *                   group_id: "group123"
   *                   title: "Обновленная задача"
   *                   description: "Обновленное описание задачи"
   *                   completed: true
   *                   created_at: 1672531200
   *                   deadline_at: 1672617600
   *                   updated_at: 1672531200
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
  async changeTodo(req: Request, res: Response) {
    const body: ChangeTodoObj = req.body;
    const userId = ((req as CustomRequest).user as UserPayload)._id;
    const todo = await TodoService.changeTodo(body, userId);
    res.status(200).json(todo);
  }
}

export default new TodoController();
