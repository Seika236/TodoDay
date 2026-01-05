import ApiError, { InvalidateVariantsValue } from "../exceptions/api-error.ts";
import type { NextFunction, Request, Response } from "express";

interface ErrorMiddlewareResponse {
  message: string;
  errors: any[];
}

function ErrorsMiddleware(
  err,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log(err);
  if (err instanceof ApiError) {
    if (err.type) {
      switch (err.type) {
        case InvalidateVariantsValue.INVALIDACCESSTOKEN:
          return;
        case InvalidateVariantsValue.REFRESHEXCEPTION:
          res.clearCookie("refreshToken");
          return;
      }
    }
    const responseError: ErrorMiddlewareResponse = {
      message: err.message,
      errors: err.errors,
    };
    res.status(err.status).json(responseError);
    return;
  }

  res.status(500).json({ message: "непредвиденная ошибка" });
}

export default ErrorsMiddleware;
