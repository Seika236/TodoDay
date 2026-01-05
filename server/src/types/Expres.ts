import type { JwtPayload } from "jsonwebtoken";
import type { Request } from "express";

export interface CustomRequest extends Request {
  user: JwtPayload | string;
}
