import {
  createApi,
  type FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { TODO_URL } from "@/utils/constants";
import type {
  ChangeTodo,
  CreateTodo,
  QueryTodo,
  TodoObj,
} from "@/types/ITodo.ts";
import type { BaseQueryFn, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { fetchCheckAuth } from "@/store/reducers/actionCreator/authAction.ts";

interface GetTodosQuery {
  limit: number;
  page: number;
  groupId?: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    await api.dispatch(fetchCheckAuth());
    result = await baseQuery(args, api, extraOptions);
  }
  return result;
};

export const TodoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Todos"],
  endpoints: (build) => ({
    getTodos: build.query<QueryTodo, GetTodosQuery>({
      query: (arg) => ({
        url: TODO_URL,
        params: { limit: arg.limit, groupId: arg.groupId, page: arg.page },
      }),
      providesTags: ["Todos"],
    }),
    getTodo: build.query<TodoObj, string>({
      query: (id) => ({
        url: `${TODO_URL}/${id}`,
      }),
      providesTags: ["Todos"],
    }),
    createTodo: build.mutation<TodoObj, CreateTodo>({
      query: (todo) => ({
        url: TODO_URL,
        method: "POST",
        body: todo,
      }),
      invalidatesTags: ["Todos"],
    }),
    deleteTodo: build.mutation<TodoObj, string>({
      query: (id) => ({
        url: `${TODO_URL}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],
    }),
    changeTodo: build.mutation<TodoObj, ChangeTodo>({
      query: (changeTodo) => ({
        url: TODO_URL,
        method: "PATCH",
        body: changeTodo,
      }),
      invalidatesTags: ["Todos"],
    }),
  }),
});

export const {
  useCreateTodoMutation,
  useGetTodosQuery,
  useDeleteTodoMutation,
  useChangeTodoMutation,
  useGetTodoQuery,
} = TodoApi;
