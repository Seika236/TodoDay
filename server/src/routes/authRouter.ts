import * as express from "express";
import AuthController from "../controllers/authController.ts";
import { check } from "express-validator";
import expressAsyncHandler from "express-async-handler";
import validationResultMiddleware from "../middlewares/validation-result-middleware.ts";

const router = express.Router();

router.post(
  "/login",
  check("email")
    .isEmail()
    .withMessage("невалидный email адрес")
    .isString()
    .withMessage("email должен быть строкой"),
  check("password")
    .isString()
    .withMessage("email должен быть строкой")
    .isLength({ min: 8, max: 16 })
    .withMessage("пароль должен содержать от 8 до 16 символов")
    .matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,}$/)
    .withMessage(
      "пароль должен содержать одну заглавную, одну строчную букву, цифру и спец.символ",
    ),
  validationResultMiddleware,
  expressAsyncHandler(AuthController.login),
);

router.post(
  "/authorization",
  check("email", "невалидный email адрес").isEmail().isString(),
  check("password")
    .isString()
    .withMessage("пароль должен быть строкового типа")
    .isLength({ min: 8, max: 16 })
    .withMessage("пароль должен содержать от 8 до 16 символов")
    .matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,}$/)
    .withMessage(
      "пароль должен содержать одну заглавную, одну строчную букву, цифру и спец.символ",
    ),
  validationResultMiddleware,
  expressAsyncHandler(AuthController.authorization),
);

router.get(
  "/authorization/discord",
  expressAsyncHandler(AuthController.discordRedirect),
);

router.post(
  "/authorization/discord",
  expressAsyncHandler(AuthController.discordAuthorization),
);

router.post(
  "/resend",
  expressAsyncHandler(AuthController.resendVerificationEmail),
);
router.get("/refresh", expressAsyncHandler(AuthController.refresh));
router.get("/logout", expressAsyncHandler(AuthController.logout));
router.get(
  "/activate/:link",
  check("link")
    .isString()
    .withMessage("ссылка должна быть строкового типа")
    .notEmpty()
    .withMessage("ссылка не может быть пустой"),
  validationResultMiddleware,
  expressAsyncHandler(AuthController.confirmEmail),
);

export default router;
