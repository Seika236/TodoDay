import { Router } from "express";
import { check } from "express-validator";
import expressAsyncHandler from "express-async-handler";
import validationResultMiddleware from "../middlewares/validation-result-middleware.ts";
import authMiddleware from "../middlewares/auth-middleware.ts";
import SettingsController from "../controllers/settingsController.ts";

const router = Router();

router.get(
  "/settings/:id",
  authMiddleware,
  check("id")
    .isString()
    .withMessage("id должен быть строкой")
    .notEmpty()
    .withMessage("id не может быть пустым"),
  validationResultMiddleware,
  expressAsyncHandler(SettingsController.getSettingsById),
);
router.post(
  "/settings/:id",
  check("id")
    .isString()
    .withMessage("id должен быть строкой")
    .notEmpty()
    .withMessage("id не может быть пустым"),
  validationResultMiddleware,
  expressAsyncHandler(SettingsController.createSettings),
);

router.post(
  "/settings",
  authMiddleware,
  check("language").isString(),
  check("rest_time").isString(),
  check("work_time").isString(),
  validationResultMiddleware,
  expressAsyncHandler(SettingsController.setSettings),
);

export default router;
