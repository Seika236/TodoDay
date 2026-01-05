import { createAsyncThunk } from "@reduxjs/toolkit";
import type { BackendError } from "@/types/Errors.ts";
import UserService from "@/services/userService.ts";
import type { ChangeData, UserObj } from "@/types/User.ts";

export const fetchChangeUser = createAsyncThunk<
  UserObj,
  ChangeData | FormData,
  { rejectValue: BackendError }
>("user", async (data, { rejectWithValue }) => {
  return await UserService.setUserSettings(data)
    .then((user) => user.data)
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
