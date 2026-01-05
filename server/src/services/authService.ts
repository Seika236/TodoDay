import UserService from "./userService.ts";
import * as bcrypt from "bcrypt";
import UserDTO from "../DTO/UserDTO.ts";
import type { UserPayload } from "../types/Payloads.ts";
import JwtService from "./jwtService.ts";
import createRandomStroke from "../utils/createRandomStroke.ts";
import EmailService from "./emailService.ts";
import ActivateLinkService from "./activateLinkService.ts";
import type { ActivationLinkDocument } from "../types/ActivationLink.ts";
import ApiError from "../exceptions/api-error.ts";
import type { DeleteResult } from "mongoose";
import SettingsService from "./settingsService.ts";
import SettingsDTO from "../DTO/SettingsDTO.ts";
import oauthService from "./oauthService.ts";
import { createUserPayload } from "../utils/createUserPayload.ts";
import { getUserLoginReturnType } from "../utils/getUserLoginReturnType.ts";
import { getUserAuthorizationReturnType } from "../utils/getUserAuthorizatonReturnType.ts";

interface ReturnType {
  user: UserPayload;
  refreshToken: string;
  accessToken: string;
  settings: SettingsDTO;
}

type Authorization = (userDto: UserDTO) => Promise<ReturnType>;
type login = (userDto: UserDTO) => Promise<ReturnType>;
type ConfirmEmail = (
  link: string | undefined,
) => Promise<ActivationLinkDocument>;
type ResendVerificationEmail = (email: string) => Promise<void>;
type Refresh = (token: string | undefined) => Promise<ReturnType>;
type Logout = (token: string | undefined) => Promise<DeleteResult>;
type DiscordAuthorization = (code: string | null) => Promise<ReturnType>;

class AuthService {
  login: login = async (userDto) => {
    const user = await UserService.getUserByEmail(userDto.email);
    if (!user) {
      throw ApiError.UNAUTORIZED(
        "пользователь с таким email адресом не зарегистрирован",
      );
    }

    const isAllow = await bcrypt.compare(userDto.password, user.password);
    if (!isAllow) {
      throw ApiError.BADREQUEST("пользователь ввёл неверный пароль");
    }
    return await getUserLoginReturnType(user);
  };

  authorization: Authorization = async (userDto) => {
    const candidate = await UserService.getUserByEmail(userDto.email);
    if (candidate) {
      throw ApiError.UNAUTORIZED("пользователь уже зарегистрирован");
    }

    const hashedPassword = await bcrypt.hash(userDto.password, 4);
    const user = await UserService.createUser({
      email: userDto.email,
      password: hashedPassword,
    });
    if (!user) {
      throw ApiError.BADREQUEST();
    }

    return await getUserAuthorizationReturnType(user, false);
  };

  discordAuthorization: DiscordAuthorization = async (code) => {
    if (!code) {
      throw ApiError.UNAUTORIZED();
    }
    const response = await oauthService.exchageCode(code);
    if (!response) {
      throw ApiError.UNAUTORIZED();
    }

    const userData = await oauthService.getUserData(
      response.access_token,
      response.token_type,
    );

    if (!userData) {
      throw ApiError.UNAUTORIZED();
    }
    const candidate = await UserService.getUserByEmail(userData.email);
    if (!candidate) {
      const userPassword = createRandomStroke();
      const hashedPassword = await bcrypt.hash(userPassword, 4);
      const user = await UserService.createUser({
        email: userData.email,
        password: hashedPassword,
      });

      if (!user) {
        throw ApiError.UNAUTORIZED();
      }
      return await getUserAuthorizationReturnType(user, true);
    }

    return await getUserLoginReturnType(candidate);
  };

  logout: Logout = async (token) => {
    if (!token) {
      throw ApiError.UNAUTORIZED();
    }

    const deleteResult = await JwtService.removeRefreshToken(token);

    return deleteResult;
  };

  refresh: Refresh = async (token) => {
    if (!token) {
      throw ApiError.UNAUTORIZED();
    }

    const refreshTokenDocument = await JwtService.validateRefreshToken(token);
    const user = await UserService.getUserById(refreshTokenDocument.user_id);
    if (!user) {
      throw ApiError.UNAUTORIZED();
    }

    const activateLinkDocument = await ActivateLinkService.findLinkByUserId(
      user._id,
    );

    const userSettings = await SettingsService.getSettingsById(user._id);
    if (!userSettings) {
      throw ApiError.UNAUTORIZED("отсутствуют пользовательские настройки");
    }

    const newUserPayload: UserPayload = createUserPayload(
      user,
      activateLinkDocument,
    );

    const refreshToken = createRandomStroke();
    const accessToken = JwtService.generateAccessToken(newUserPayload);
    await JwtService.createRefreshToken(user._id, refreshToken);

    return {
      user: newUserPayload,
      refreshToken: refreshToken,
      accessToken,
      settings: userSettings,
    };
  };

  confirmEmail: ConfirmEmail = async (link) => {
    if (!link) {
      throw ApiError.BADREQUEST("неверный адрес для подтверждения почты");
    }
    const confirmedLink = await ActivateLinkService.confirmLink(link);
    return confirmedLink;
  };

  resendVerificationEmail: ResendVerificationEmail = async (email) => {
    const user = await UserService.getUserByEmail(email);
    if (!user) {
      throw ApiError.UNAUTORIZED();
    }
    const userEmailLink = await ActivateLinkService.findLinkByUserId(user._id);
    if (userEmailLink.is_active) {
      throw ApiError.UNAUTORIZED("пользователь уже подтвердил почту");
    }
    const activateLink = createRandomStroke(
      `${process.env.CLIENT_URL}auth/activate/`,
    );
    userEmailLink.activation_link = activateLink;
    await userEmailLink.save();
    EmailService.sendActivationEmail(user.email, activateLink);
  };
}

export default new AuthService();
