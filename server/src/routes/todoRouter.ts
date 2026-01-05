import { Router } from "express";
import { check } from "express-validator";
import expressAsyncHandler from "express-async-handler";
import TodoController from "../controllers/todoController.ts";
import validationResultMiddleware from "../middlewares/validation-result-middleware.ts";
import authMiddleware from "../middlewares/auth-middleware.ts";

const router = Router();

router.get(
  "/todos/:id",
  authMiddleware,
  check("id")
    .isString()
    .withMessage("id должен быть строкой")
    .notEmpty()
    .withMessage("id не может быть пустым"),
  validationResultMiddleware,
  expressAsyncHandler(TodoController.getTodoById),
);
router.get(
  "/todos",
  authMiddleware,
  expressAsyncHandler(TodoController.getAllTodo),
);
router.post(
  "/todos",
  authMiddleware,
  check("title")
    .isString()
    .withMessage("заголовок должен быть строкой")
    .notEmpty()
    .withMessage("заголовок не может быть пустым")
    .isLength({ min: 6 })
    .withMessage("длина заголовка должна быть не менее 6 символов"),
  check("description")
    .isString()
    .withMessage("описание должено быть строкой")
    .isLength({ min: 10, max: 100 })
    .withMessage("описание не должно быть меньше 10 и больше 100 символов"),
  validationResultMiddleware,
  expressAsyncHandler(TodoController.createTodo),
);
router.delete(
  "/todos/:id",
  authMiddleware,
  check("id")
    .isString()
    .withMessage("id должен быть строкой")
    .notEmpty()
    .withMessage("id не может быть пустым"),
  validationResultMiddleware,
  expressAsyncHandler(TodoController.deleteTodo),
);
router.patch(
  "/todos",
  authMiddleware,
  check("title")
    .optional()
    .isString()
    .withMessage("заголовок должен быть строкой")
    .isLength({ min: 6 })
    .withMessage("длина заголовка должна быть не менее 6 символов"),
  check("description")
    .optional()
    .isString()
    .withMessage("описание должно быть строкой")
    .isLength({ min: 10, max: 100 })
    .withMessage("описание не должно быть меньше 10 и больше 100 символов"),
  check("completed")
    .optional()
    .isBoolean()
    .withMessage("описание должно быть типом boolean"),
  check("is_favorite")
    .optional()
    .isBoolean()
    .withMessage("описание должно быть типом boolean"),
  check("deadline_at")
    .optional()
    .isNumeric()
    .withMessage("поле должно быть числом"),
  check("todo_id").isString().withMessage("id должен быть строкой"),
  check("group_id").optional().isString().withMessage("id должен быть строкой"),
  validationResultMiddleware,
  expressAsyncHandler(TodoController.changeTodo),
);

export default router;
