import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TodoObj } from "@/types/ITodo.ts";

interface SessionState {
  activeGroup: string;
  notification: string;
  runTodo: TodoObj | null;
  initialTimer: number;
  startAt: number;
  isRunTask: boolean;
  isRestTime: boolean;
  now: number;
}

const initialState: SessionState = {
  activeGroup: "",
  runTodo: null,
  notification: "",
  initialTimer: 0,
  startAt: 0,
  isRunTask: false,
  isRestTime: false,
  now: 0,
};

export const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    setIsRunTask: (state, action: PayloadAction<boolean>) => {
      state.isRunTask = action.payload;
    },
    setIsRestTime: (state, action: PayloadAction<boolean>) => {
      state.isRestTime = action.payload;
    },
    setNow: (state, action: PayloadAction<number>) => {
      state.now = action.payload;
    },
    setStartAt: (state, action: PayloadAction<number>) => {
      state.startAt = action.payload;
    },
    setInitialTimer: (state, action: PayloadAction<number>) => {
      state.initialTimer = action.payload;
    },
    setActiveGroup: (state, action: PayloadAction<string>) => {
      state.activeGroup = action.payload;
    },
    setRunTodo: (state, action: PayloadAction<TodoObj | null>) => {
      state.runTodo = action.payload;
    },
    setNotificaton: (state, action: PayloadAction<string>) => {
      state.notification = action.payload;
      setTimeout(() => {
        state.notification = "";
      }, 4000);
    },
  },
});

export const {
  setActiveGroup,
  setRunTodo,
  setInitialTimer,
  setStartAt,
  setIsRunTask,
  setIsRestTime,
  setNow,
} = sessionSlice.actions;
