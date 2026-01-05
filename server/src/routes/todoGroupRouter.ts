import { Router } from "express";
import { check } from "express-validator";
import expressAsyncHandler from "express-async-handler";
import validationResultMiddleware from "../middlewares/validation-result-middleware.ts";
import authMiddleware from "../middlewares/auth-middleware.ts";
import TodoGroupController from "../controllers/todoGroupController.ts";

const router = Router();

router.get(
  "/todoGroup/:id",
  authMiddleware,
  check("id")
    .isString()
    .withMessage("id должен быть строкой")
    .notEmpty()
    .withMessage("id не может быть пустым"),
  validationResultMiddleware,
  expressAsyncHandler(TodoGroupController.getTodoGroup),
);
router.get(
  "/todoGroup",
  authMiddleware,
  expressAsyncHandler(TodoGroupController.getAllTodoGroups),
);
router.post(
  "/todoGroup",
  authMiddleware,
  check("name")
    .isString()
    .withMessage("заголовок должен быть строкой")
    .notEmpty()
    .withMessage("заголовок не может быть пустым"),
  validationResultMiddleware,
  expressAsyncHandler(TodoGroupController.createTodoGroup),
);
router.patch(
  "/todoGroup",
  authMiddleware,
  check("name")
    .optional()
    .isString()
    .withMessage("заголовок должен быть строкой")
    .isLength({ min: 6 })
    .withMessage("длина заголовка должна быть не менее 6 символов"),
  check("id").optional().isString().withMessage("id должен быть строкой"),
  validationResultMiddleware,
  expressAsyncHandler(TodoGroupController.renameTodoGroup),
);
router.delete(
  "/todoGroup/:id",
  authMiddleware,
  check("id")
    .isString()
    .withMessage("id должен быть строкой")
    .notEmpty()
    .withMessage("id не может быть пустым"),
  validationResultMiddleware,
  expressAsyncHandler(TodoGroupController.deleteTodoGroup),
);

export default router;
