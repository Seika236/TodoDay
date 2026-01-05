import { useGetTodoQuery } from "@/services/TodoService.ts";
import Loader from "@/components/UI/Loader.tsx";
import { Timer } from "@/components/UI/Timer.tsx";
import Header from "@/components/Header.tsx";
import Main from "@/components/Main.tsx";
import { useParams } from "react-router";
import ActionContainer from "@/components/ActionContainer.tsx";
import ActionButton from "@/components/UI/ActionButton.tsx";
import PauseIcon from "@/assets/icons/pause-icon.tsx";
import PlayIcon from "@/assets/icons/play-Icon.tsx";
import {
  setInitialTimer,
  setIsRestTime,
  setIsRunTask,
  setRunTodo,
  setStartAt,
} from "@/store/reducers/sessionReducer.ts";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import { stringToTime } from "@/helpers/stringToTime.ts";
import { useEffect } from "react";
import { getTimeForTimer } from "@/helpers/getTimeForTimer.ts";
import { fetchChangeUser } from "@/store/reducers/actionCreator/userAction.ts";

export default function TimerPage() {
  const { id } = useParams();
  const { workTime } = useAppSelector((state) => state.slicesReducer.settings);
  const { runTodo, initialTimer, startAt, isRunTask, now } = useAppSelector(
    (state) => state.slicesReducer.session,
  );
  const { isLoading, error, data } = useGetTodoQuery(id || "");
  const dispatch = useAppDispatch();

  const timeFromStart = now - (startAt ?? now);
  const timer = timeFromStart + initialTimer;
  const { user } = useAppSelector((state) => state.slicesReducer.auth);

  useEffect(() => {
    if (stringToTime(workTime) - timer < 0 && isRunTask) {
      dispatch(setIsRunTask(false));
      dispatch(setRunTodo(null));
      dispatch(setIsRestTime(true));
      dispatch(setInitialTimer(0));
      dispatch(setStartAt(0));
    }
  }, [timer, isRunTask]);

  const getTimerContent = () => {
    if (isLoading) {
      return <Loader />;
    }

    if (error || !data) {
      return <div>не удалось получить задачу</div>;
    }

    return (
      <div
        className={
          "grid justify-start gap-y-1 py-2.5 text-start rounded-xl mb-3"
        }
      >
        <h2>{data.title}</h2>
        <p className={"ml-2 opacity-75"}>{data.description}</p>
      </div>
    );
  };

  const onRunningClick = () => {
    if (isRunTask && runTodo?.id !== data?.id) {
      const result = confirm("действительно хотите прервать прошлую задачу");
      if (result) {
        dispatch(setRunTodo(null));
        dispatch(setIsRunTask(!isRunTask));
      } else {
        return;
      }
    }

    dispatch(setIsRunTask(!isRunTask));
    if (!startAt) {
      dispatch(setStartAt(Date.now()));
    } else {
      dispatch(setInitialTimer(timer));
      dispatch(setStartAt(0));
    }

    if (data && !isRunTask) {
      dispatch(setRunTodo(data));
    } else {
      dispatch(setRunTodo(null));
    }
  };

  const onCompletedTusk = () => {
    const isEnd = confirm("завершить текущую задачу?");
    if (user?.completed_tasks !== undefined) {
      dispatch(fetchChangeUser({ completed_tasks: user?.completed_tasks + 1 }));
    }

    if (isEnd) {
      onRunningClick();
    }
  };

  return (
    <div>
      <Header variant={"Timer"}></Header>
      <Main>
        <div className={"grid justify-center gap-y-2.5"}>
          <Timer
            isRun={isRunTask && data?.id === runTodo?.id && !!data?.id}
            description={"Total Time"}
            time={getTimeForTimer(startAt, workTime, timer, initialTimer)}
          />
          {getTimerContent()}
        </div>
        <ActionContainer>
          <ActionButton variant={"running"} onClick={onRunningClick}>
            {isRunTask ? (
              <PauseIcon />
            ) : (
              <PlayIcon
                className={"icon-size text-gray-600 dark:text-white ml-1"}
              />
            )}
          </ActionButton>
          {runTodo?.id === data?.id ? (
            <ActionButton variant={"confirm"} onClick={onCompletedTusk} />
          ) : null}
        </ActionContainer>
      </Main>
    </div>
  );
}
