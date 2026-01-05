import { Router } from "express";
import UserController from "../controllers/userController.ts";
import { check } from "express-validator";
import expressAsyncHandler from "express-async-handler";
import authMiddleware from "../middlewares/auth-middleware.ts";

const router = Router();

router.get(
  "/users/:id",
  authMiddleware,
  check("id")
    .isString()
    .withMessage("id должен быть строкой")
    .notEmpty()
    .withMessage("id не может быть пустым"),
  expressAsyncHandler(UserController.getUserById),
);

router.get(
  "/users",
  authMiddleware,
  expressAsyncHandler(UserController.getAllUsers),
);

router.patch(
  "/users",
  check("name").isString().withMessage("id должен быть строкой"),
  check("surname").isString().withMessage("id должен быть строкой"),
  authMiddleware,
  expressAsyncHandler(UserController.changeUserSettings),
);

export default router;
