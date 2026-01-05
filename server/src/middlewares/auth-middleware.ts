import ApiError from "../exceptions/api-error.ts";
import JwtService from "../services/jwtService.ts";
import type { NextFunction, Request, Response } from "express";
import type { CustomRequest } from "../types/Expres.ts";

function AuthMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const autorizationHeader = req.headers.authorization;
    if (!autorizationHeader) {
      return next(ApiError.UNAUTORIZED());
    }

    const tokenType = autorizationHeader.split(" ")[0];
    const accessToken = autorizationHeader.split(" ")[1];
    if (tokenType !== "Bearer" || !accessToken) {
      return next(ApiError.UNAUTORIZED());
    }
    const user = JwtService.validateAccessToken(accessToken);
    (req as CustomRequest).user = user;
    next();
  } catch (e) {
    next(e);
  }
}

export default AuthMiddleware;
