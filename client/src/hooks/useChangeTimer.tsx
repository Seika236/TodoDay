import { useNow } from "@/hooks/useNow.ts";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import { setNow } from "@/store/reducers/sessionReducer.ts";

export function useChangeTimer() {
  const { startAt, isRunTask } = useAppSelector(
    (state) => state.slicesReducer.session,
  );
  const dispatch = useAppDispatch();

  dispatch(setNow(useNow(1000, !!startAt && isRunTask, () => {})));
  return <div></div>;
}
