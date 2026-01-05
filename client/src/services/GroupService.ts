import {
  createApi,
  type FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import type { QueryTodoGroup, RenameTodoGroup } from "@/types/TodoGroup.ts";
import { GROUP_URL } from "@/utils/constants";
import type { BaseQueryFn, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { fetchCheckAuth } from "@/store/reducers/actionCreator/authAction.ts";

interface GetTodoGroupsQueryType {
  limit?: number;
  page?: number;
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

export const GroupApi = createApi({
  reducerPath: "groupApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Groups"],
  endpoints: (build) => ({
    getTodoGroups: build.query<QueryTodoGroup, GetTodoGroupsQueryType>({
      query: ({ limit, page }) => ({
        url: GROUP_URL,
        params: { limit: limit, page: page },
      }),
      providesTags: ["Groups"],
    }),
    createTodoGroup: build.mutation<QueryTodoGroup, string>({
      query: (groupName) => ({
        url: GROUP_URL,
        method: "POST",
        body: { name: groupName },
      }),
      invalidatesTags: ["Groups"],
    }),
    renameTodoGroup: build.mutation<RenameTodoGroup, RenameTodoGroup>({
      query: (renameGroupObj) => ({
        url: `${GROUP_URL}/`,
        method: "PATCH",
        body: renameGroupObj,
      }),
      invalidatesTags: ["Groups"],
    }),
    removeTodoGroup: build.mutation<QueryTodoGroup, string>({
      query: (groupId) => ({
        url: `${GROUP_URL}/${groupId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Groups"],
    }),
  }),
});

export const {
  useGetTodoGroupsQuery,
  useCreateTodoGroupMutation,
  useRemoveTodoGroupMutation,
  useRenameTodoGroupMutation,
} = GroupApi;
