import jwt, { type JwtPayload } from "jsonwebtoken";
import type { UserPayload, UserJwtPayload } from "../types/Payloads.ts";
import { type DeleteResult } from "mongoose";
import TokenModel from "../models/tokenModel.ts";
import type { TokenDocument } from "../types/Token.ts";
import GenerateRefreshDate from "../utils/generateRefreshDate.ts";
import validateDateByRefresh from "../utils/validateDateByRefresh.ts";
import ApiError from "../exceptions/api-error.ts";

type CreateAccessToken = (payload: UserPayload) => string;
type CreateRefreshToken = (
  userId: string,
  refreshToken: string,
) => Promise<void>;
type FindRefreshModelByUserId = (id: string) => Promise<TokenDocument | null>;
type ValidateRefreshToken = (token: string) => Promise<TokenDocument>;
type FindRefreshModelByRefreshToken = (
  refreshToken: string,
) => Promise<TokenDocument | null>;
type RemoveRefreshToken = (refreshToken: string) => Promise<DeleteResult>;
type ValidateAccessToken = (accessToken: string) => JwtPayload | string;
class JwtService {
  generateAccessToken: CreateAccessToken = (payload) => {
    const accessToken: string = jwt.sign(
      payload,
      process.env.ACCESS_SECRET_KEY || "MY__SECRET__KEY__AI",
      { expiresIn: "10h" },
    );
    return accessToken;
  };

  createRefreshToken: CreateRefreshToken = async (id, refreshToken) => {
    const refreshModel = await this.findRefreshModelByUserId(id);
    if (refreshModel) {
      await this.removeRefreshToken(refreshModel.refreshToken);
    }
    const date = Date.now();
    await TokenModel.create({
      user_id: id,
      refreshToken,
      created_at: date,
      expires_at: GenerateRefreshDate(date),
    });
  };

  private findRefreshModelByUserId: FindRefreshModelByUserId = async (id) => {
    const tokenModel = await TokenModel.findOne({ user_id: id });
    return tokenModel;
  };

  private findRefreshModelByRefreshToken: FindRefreshModelByRefreshToken =
    async (token) => {
      const refreshModel = await TokenModel.findOne({ refreshToken: token });
      return refreshModel;
    };

  removeRefreshToken: RemoveRefreshToken = async (refreshToken) => {
    const token = await TokenModel.deleteOne({ refreshToken });
    return token;
  };

  validateRefreshToken: ValidateRefreshToken = async (refreshToken) => {
    const refreshTokenModel =
      await this.findRefreshModelByRefreshToken(refreshToken);
    if (!refreshTokenModel) {
      throw ApiError.UNAUTORIZED("невалидный refresh");
    }

    const isRefresh = validateDateByRefresh(refreshTokenModel.expires_at);
    if (!isRefresh) {
      throw ApiError.UNAUTORIZED("срок действия токена истёк");
    }

    return refreshTokenModel;
  };

  validateAccessToken: ValidateAccessToken = (accessToken) => {
    try {
      const user = jwt.verify(
        accessToken,
        process.env.JWT_ACCESS_SECRET_KEY || "",
      );

      return user;
    } catch (e) {
      throw ApiError.UNAUTORIZED();
    }
  };
}

export default new JwtService();
