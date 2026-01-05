import type { UserDocument } from "../types/User.ts";
import createRandomStroke from "./createRandomStroke.ts";
import ActivateLinkService from "../services/activateLinkService.ts";
import EmailService from "../services/emailService.ts";
import type { UserPayload } from "../types/Payloads.ts";
import { createUserPayload } from "./createUserPayload.ts";
import SettingsService from "../services/settingsService.ts";
import JwtService from "../services/jwtService.ts";

export async function getUserAuthorizationReturnType(
  user: UserDocument,
  is_active: boolean,
) {
  const activateLink = createRandomStroke(
    `${process.env.CLIENT_URL}auth/activate/`,
  );
  await ActivateLinkService.createLinkModel({
    activation_link: activateLink,
    user_id: user._id,
    is_active: is_active,
  });
  if (!is_active) EmailService.sendActivationEmail(user.email, activateLink);

  const payload: UserPayload = createUserPayload(user, {
    is_active: is_active,
    activation_link: activateLink,
  });

  const userSettings = await SettingsService.createSettings(user._id);

  const accessToken = JwtService.generateAccessToken(payload);
  const refreshToken = createRandomStroke();
  await JwtService.createRefreshToken(user._id, refreshToken);

  return {
    user: payload,
    accessToken,
    refreshToken,
    settings: userSettings,
  };
}
