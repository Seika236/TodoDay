// @ts-ignore
import { Result, validationResult } from "express-validator";
import ApiError from "../exceptions/api-error.ts";
import type { Response, Request, NextFunction } from "express";

function ValidationResultMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const result: Result = validationResult(req);
  const errors = result.array();
  if (errors.length) {
    const myErrors = errors.map((err) => {
      return `${err.path} - ${err.msg}`;
    });
    next(ApiError.VALIDATIONERROR(myErrors));
  }
  next();
}

export default ValidationResultMiddleware;
