// @ts-ignore
import multer from "multer";
import path from "node:path";
import * as fs from "node:fs";
import ApiError from "../exceptions/api-error.ts";
import { fileURLToPath } from "node:url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.resolve(__dirname, "..", "..", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    const uploadAvatarsDir = path.resolve(
      __dirname,
      "..",
      "..",
      "uploads/avatars",
    );
    if (!fs.existsSync(uploadAvatarsDir)) {
      fs.mkdirSync(uploadAvatarsDir);
    }
    cb(null, uploadAvatarsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

export const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      ApiError.BADREQUEST(
        "Invalid file type. Only JPEG, PNG, GIF are allowed.",
      ),
      false,
    );
  }
};
