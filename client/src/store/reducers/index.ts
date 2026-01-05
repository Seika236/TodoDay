import { combineSlices } from "@reduxjs/toolkit";
import { settingsSlice } from "@/store/reducers/settingsReducer.ts";
import { sessionSlice } from "@/store/reducers/sessionReducer.ts";
import { profileSlice } from "@/store/reducers/profileReducer.ts";
import { authSlice } from "@/store/reducers/authReducer.ts";

export const slicesReducer = combineSlices(
  authSlice,
  settingsSlice,
  sessionSlice,
  profileSlice,
);
