import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { slicesReducer } from "./reducers";
import { GroupApi } from "@/services/GroupService.ts";
import { TodoApi } from "@/services/TodoService.ts";

const rootReducer = combineReducers({
  slicesReducer,
  [GroupApi.reducerPath]: GroupApi.reducer,
  [TodoApi.reducerPath]: TodoApi.reducer,
});

export function setupStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(GroupApi.middleware, TodoApi.middleware),
  });
}

export type AppStore = ReturnType<typeof setupStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
