import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { fetchChangeUser } from "@/store/reducers/actionCreator/userAction.ts";

interface ProfileState {
  error: string;
  isLoading: boolean;
  totalTasks: number;
}

const initialState: ProfileState = {
  error: "",
  isLoading: false,
  totalTasks: 0,
};

export const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    clearError: (state) => {
      state.error = "";
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    setTotalTasks: (state, action: PayloadAction<number>) => {
      state.totalTasks = action.payload;
    },
  },
  extraReducers: (builder) => {
    (builder.addCase(fetchChangeUser.fulfilled, (state, action) => {
      if (action.payload) state.isLoading = false;
    }),
      builder.addCase(fetchChangeUser.rejected, (state, action) => {
        if (action.payload) state.isLoading = false;
      }));
  },
});

export const { clearError, setError, setIsLoading, setTotalTasks } =
  profileSlice.actions;
