import $api from "../http";
import axios, { type AxiosResponse } from "axios";
import type { ResponseType } from "../types/Auth.ts";

type Login = (
  email: string,
  password: string,
) => Promise<AxiosResponse<ResponseType>>;
type Authorization = (
  email: string,
  password: string,
  name?: string,
) => Promise<AxiosResponse<ResponseType>>;
type DiscordOAuth = () => Promise<AxiosResponse<string>>;
type DiscordAuthorization = (
  code: string,
  state: string,
) => Promise<AxiosResponse<ResponseType>>;
type Logout = () => Promise<void>;
type ResendVerificationEmail = (email: string) => Promise<void>;
type CheckAuth = () => Promise<AxiosResponse<ResponseType>>;
type ConfirmEmail = (confirmEmail: string) => Promise<AxiosResponse<void>>;

class AuthService {
  login: Login = async (email, password) => {
    const userDto = await $api.post<ResponseType>("/auth/login", {
      email,
      password,
    });
    return userDto;
  };
  authorization: Authorization = async (email, password, name) => {
    const userDto = await $api.post<ResponseType>("/auth/authorization", {
      email,
      password,
      name,
    });
    return userDto;
  };

  discordOAuthRedirect: DiscordOAuth = async () => {
    return await $api.get<string>("/auth/authorization/discord");
  };

  discordAuthorization: DiscordAuthorization = async (code: string, state) => {
    return await $api.post<ResponseType>("/auth/authorization/discord", {
      code,
      state,
    });
  };

  logout: Logout = async () => {
    await $api.get("auth/logout");
  };

  resendVerificationEmail: ResendVerificationEmail = async (email) => {
    await $api.post("auth/resend", { email });
  };

  confirmEmail: ConfirmEmail = async (confirmEmail) => {
    return await axios.get<void>(
      import.meta.env.VITE_API_URL + `auth/activate/${confirmEmail}`,
    );
  };

  checkAuth: CheckAuth = async () => {
    const userDto = await axios.get<ResponseType>(
      import.meta.env.VITE_API_URL + "/auth/refresh",
      {
        withCredentials: true,
      },
    );
    return userDto;
  };
}

export default new AuthService();
