import { createAsyncThunk } from "@reduxjs/toolkit";
import AuthService from "../../../services/AuthService.ts";
import type { BackendError } from "@/types/Errors.ts";
import type { ResponseType } from "@/types/Auth.ts";
import type { AxiosResponse } from "axios";

interface LoginForm {
  email: string;
  password: string;
}

interface AuthorizationForm {
  email: string;
  password: string;
  name?: string;
}

interface FetchDiscordAuthorizationArgs {
  state: string | null;
  code: string | null;
}

let refreshPromise: Promise<any> | null = null;

export const fetchLogin = createAsyncThunk<
  ResponseType,
  LoginForm,
  { rejectValue: BackendError }
>("auth/login", async (userData, { rejectWithValue }) => {
  return AuthService.login(userData.email, userData.password)
    .then((user) => user.data)
    .catch((e) => {
      if (e.response) {
        throw rejectWithValue(e.response?.data);
      } else {
        throw rejectWithValue({
          message: "No response from server (network error)",
          errors: [],
        });
      }
    });
});

export const fetchDiscordRedirect = createAsyncThunk<
  string,
  void,
  { rejectValue: BackendError }
>("auth/redirect/discord", async (_, { rejectWithValue }) => {
  return AuthService.discordOAuthRedirect()
    .then((user) => user.data)
    .catch((e) => {
      if (e.response) {
        throw rejectWithValue(e.response?.data);
      } else {
        throw rejectWithValue({
          message: "No response from server (network error)",
          errors: [],
        });
      }
    });
});

export const fetchDiscordAuthorization = createAsyncThunk<
  ResponseType,
  FetchDiscordAuthorizationArgs,
  { rejectValue: BackendError }
>("auth/authorization/discord", async (data, { rejectWithValue }) => {
  if (!data.code)
    throw rejectWithValue({ message: "ошибка авторизации", errors: [] });
  if (!data.state)
    throw rejectWithValue({ message: "ошибка авторизации", errors: [] });
  return await AuthService.discordAuthorization(data.code, data.state)
    .then((user) => {
      return user.data;
    })
    .catch((e) => {
      if (e.response) {
        throw rejectWithValue(e.response?.data);
      } else {
        throw rejectWithValue({
          message: "No response from server (network error)",
          errors: [],
        });
      }
    });
});

export const fetchAuthorization = createAsyncThunk<
  ResponseType,
  AuthorizationForm,
  { rejectValue: BackendError }
>("auth/authorization", async (userData, { rejectWithValue }) => {
  return AuthService.authorization(
    userData.email,
    userData.password,
    userData.name,
  )
    .then((user) => user.data)
    .catch((e) => {
      if (e.response) {
        throw rejectWithValue(e.response?.data);
      } else {
        throw rejectWithValue({
          message: "No response from server (network error)",
          errors: [],
        });
      }
    });
});

export const fetchCheckAuth = createAsyncThunk<
  ResponseType,
  void,
  { rejectValue: BackendError }
>("auth/refresh", async (_, { rejectWithValue }) => {
  if (refreshPromise) {
    return await refreshPromise;
  }
  refreshPromise = (async () =>
    AuthService.checkAuth()
      .then((user) => {
        return user.data;
      })
      .catch((e) => {
        if (e.response) {
          throw rejectWithValue(e.response?.data);
        } else {
          throw rejectWithValue({
            message: "No response from server (network error)",
            errors: [],
          });
        }
      })
      .finally(() => {
        refreshPromise = null;
      }))();

  return await refreshPromise;
});

export const fetchResendEmail = createAsyncThunk<
  void,
  string,
  { rejectValue: BackendError }
>("auth/resend", async (email, { rejectWithValue }) => {
  return AuthService.resendVerificationEmail(email).catch((e) => {
    if (e.response) {
      throw rejectWithValue(e.response?.data);
    } else {
      throw rejectWithValue({
        message: "No response from server (network error)",
        errors: [],
      });
    }
  });
});

export const fetchConfirmEmail = createAsyncThunk<
  AxiosResponse<void>,
  string,
  { rejectValue: BackendError }
>("auth/activate/:link", async (confirmEmail, { rejectWithValue }) => {
  return AuthService.confirmEmail(confirmEmail).catch((e) => {
    if (e.response) {
      throw rejectWithValue(e.response?.data);
    } else {
      throw rejectWithValue({
        message: "No response from server (network error)",
        errors: [],
      });
    }
  });
});

export const fetchLogout = createAsyncThunk<
  void,
  void,
  { rejectValue: BackendError }
>("auth/login", async (_, { rejectWithValue }) => {
  return AuthService.logout().catch((e) => {
    if (e.response) {
      throw rejectWithValue(e.response?.data);
    } else {
      throw rejectWithValue({
        message: "No response from server (network error)",
        errors: [],
      });
    }
  });
});
