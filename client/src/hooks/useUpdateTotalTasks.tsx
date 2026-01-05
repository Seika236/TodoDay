import { useEffect } from "react";
import { setTotalTasks } from "@/store/reducers/profileReducer.ts";
import type { QueryTodo } from "@/types/ITodo.ts";
import { useAppDispatch } from "@/hooks/reducer.ts";

type Props = {
  todoData: QueryTodo | undefined;
};

export function useUpdateTotalTasks({ todoData }: Props) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (todoData?.total) {
      dispatch(setTotalTasks(todoData.total));
    }
  }, [todoData?.total]);
}
