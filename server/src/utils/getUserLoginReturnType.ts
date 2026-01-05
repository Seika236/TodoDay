import type { UserDocument } from "../types/User.ts";
import ActivateLinkService from "../services/activateLinkService.ts";
import ApiError from "../exceptions/api-error.ts";
import SettingsService from "../services/settingsService.ts";
import type { UserPayload } from "../types/Payloads.ts";
import { createUserPayload } from "./createUserPayload.ts";
import createRandomStroke from "./createRandomStroke.ts";
import JwtService from "../services/jwtService.ts";

export async function getUserLoginReturnType(user: UserDocument) {
  const activationLinkDocument = await ActivateLinkService.findLinkByUserId(
    user._id,
  );
  if (!activationLinkDocument.is_active) {
    throw ApiError.UNAUTORIZED("пользователь не подтвердил почту");
  }

  const userSettings = await SettingsService.getSettingsById(user._id);
  if (!userSettings) {
    throw ApiError.UNAUTORIZED("отсутствуют настройки пользователя");
  }
  const payload: UserPayload = createUserPayload(user, activationLinkDocument);

  const refreshToken = createRandomStroke();
  const accessToken = JwtService.generateAccessToken(payload);
  await JwtService.createRefreshToken(user._id, refreshToken);

  return {
    user: payload,
    accessToken,
    refreshToken,
    settings: userSettings,
  };
}
