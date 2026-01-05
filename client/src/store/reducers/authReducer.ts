import type { UserObj } from "../../types/User.ts";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  fetchAuthorization,
  fetchCheckAuth,
  fetchConfirmEmail,
  fetchDiscordAuthorization,
  fetchDiscordRedirect,
  fetchLogin,
  fetchResendEmail,
} from "@/store/reducers/actionCreator/authAction.ts";
import { fetchChangeUser } from "@/store/reducers/actionCreator/userAction.ts";

interface AuthState {
  user: UserObj | null;
  isAuth: boolean;
  error: string;
  isLoading: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuth: false,
  error: "",
  isLoading: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setIsAuth: (state, action: PayloadAction<boolean>) => {
      state.isAuth = action.payload;
    },
    clearError: (state) => {
      state.error = "";
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    (builder.addCase(fetchLogin.fulfilled, (state, action) => {
      localStorage.setItem("token", action?.payload.accessToken);
      state.isAuth = state.isAuth = action.payload.user.is_activate;
      state.user = action.payload.user;
    }),
      builder.addCase(fetchLogin.rejected, (state, action) => {
        if (action.payload) state.error = action.payload.message;
      }),
      builder.addCase(fetchAuthorization.fulfilled, (state, action) => {
        localStorage.setItem("token", action.payload.accessToken);
        state.error =
          "Письмо с подтверждением отправлено — активируйте почту, чтобы войти в аккаунт.";
      }),
      builder.addCase(fetchAuthorization.rejected, (state, action) => {
        if (action.payload) state.error = action.payload.message;
      }),
      builder.addCase(fetchDiscordAuthorization.fulfilled, (state, action) => {
        localStorage.setItem("token", action.payload.accessToken);
        state.isAuth = state.isAuth = action.payload.user.is_activate;
        state.user = action.payload.user;
      }),
      builder.addCase(fetchConfirmEmail.rejected, (state) => {
        state.error = "произошла ошибка повторите попытку позже";
      }),
      builder.addCase(fetchConfirmEmail.fulfilled, (state) => {
        state.error = "почта была успешно подтверждена";
      }),
      builder.addCase(fetchDiscordAuthorization.rejected, (state) => {
        state.error =
          "произошла ошибка при авторизации повторите попытку позже";
      }),
      builder.addCase(fetchDiscordRedirect.fulfilled, (_, action) => {
        window.location.href = action.payload;
      }),
      builder.addCase(fetchDiscordRedirect.rejected, (state) => {
        state.error =
          "произошла ошибка при авторизации повторите попытку позже";
      }),
      builder.addCase(fetchCheckAuth.pending, (state) => {
        state.isLoading = true;
      }),
      builder.addCase(fetchCheckAuth.fulfilled, (state, action) => {
        localStorage.setItem("token", action.payload.accessToken);
        state.isAuth = action.payload.user.is_activate;
        state.user = action.payload.user;
        state.isLoading = false;
      }),
      builder.addCase(fetchCheckAuth.rejected, (state) => {
        state.isAuth = false;
        state.isLoading = false;
      }),
      builder.addCase(fetchResendEmail.fulfilled, (state) => {
        state.error = "письмо отправлено";
      }),
      builder.addCase(fetchResendEmail.rejected, (state, action) => {
        if (action.payload) state.error = action.payload.message;
      }),
      builder.addCase(fetchChangeUser.fulfilled, (state, action) => {
        if (action.payload) state.user = action.payload;
      }),
      builder.addCase(fetchChangeUser.rejected, (_, action) => {
        if (action.payload) console.log(action.payload.message);
      }));
  },
});

export const { clearError, setIsAuth, setUser, setError } = authSlice.actions;
