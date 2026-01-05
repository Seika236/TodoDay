import { createAsyncThunk } from "@reduxjs/toolkit";
import type { SettingsServerType } from "@/types/Settings.ts";
import type { BackendError } from "@/types/Errors.ts";
import SettingsService from "@/services/SettingsService.ts";

export const fetchSetSettings = createAsyncThunk<
  SettingsServerType,
  SettingsServerType,
  { rejectValue: BackendError }
>("settings", async (settings, { rejectWithValue }) => {
  return await SettingsService.setUserSettings(settings)
    .then((settings) => settings.data)
    .catch((e) => {
      if (e.response) {
        return rejectWithValue(e.response?.data);
      } else {
        return rejectWithValue({
          message: "No response from server (network error)",
          errors: [],
        });
      }
    });
});
