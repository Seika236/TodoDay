import { Router } from "express";
import { check } from "express-validator";
import expressAsyncHandler from "express-async-handler";
import validationResultMiddleware from "../middlewares/validation-result-middleware.ts";
import authMiddleware from "../middlewares/auth-middleware.ts";
import LanguageController from "../controllers/languageController.ts";

const router = Router();

router.get(
  "/languages",
  authMiddleware,
  validationResultMiddleware,
  expressAsyncHandler(LanguageController.getAllLanguages),
);

router.post(
  "/languages",
  check("name")
    .isString()
    .withMessage("name должен быть строкой")
    .notEmpty()
    .withMessage("name не может быть пустым"),
  validationResultMiddleware,
  expressAsyncHandler(LanguageController.createLanguage),
);

export default router;
