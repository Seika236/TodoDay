import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ThemeVariant } from "@/types/Settings.ts";
import {
  fetchCheckAuth,
  fetchLogin,
} from "@/store/reducers/actionCreator/authAction.ts";
import { fetchSetSettings } from "@/store/reducers/actionCreator/settingsAction.ts";

interface SettingsState {
  theme: ThemeVariant;
  language: string;
  restTime: string;
  workTime: string;
}

const initialState: SettingsState = {
  theme: "light",
  language: "",
  restTime: "",
  workTime: "",
};

export const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeVariant>) => {
      state.theme = action.payload;
    },
  },
  extraReducers: (builder) => {
    (builder.addCase(fetchLogin.fulfilled, (state, action) => {
      state.language = action?.payload.settings.language;
      state.restTime = action?.payload.settings.rest_time;
      state.workTime = action?.payload.settings.work_time;
    }),
      builder.addCase(fetchCheckAuth.fulfilled, (state, action) => {
        state.language = action?.payload.settings.language;
        state.restTime = action?.payload.settings.rest_time;
        state.workTime = action?.payload.settings.work_time;
      }),
      builder.addCase(fetchSetSettings.fulfilled, (state, action) => {
        state.language = action?.payload.language;
        state.workTime = action?.payload.work_time;
        state.restTime = action?.payload.rest_time;
      }));
  },
});

export const { setTheme } = settingsSlice.actions;
