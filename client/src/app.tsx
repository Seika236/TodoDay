import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import { useEffect, useRef, useState } from "react";
import { fetchCheckAuth } from "@/store/reducers/actionCreator/authAction.ts";
import { Route, Routes } from "react-router";
import protectRouter from "@/routes/ProtectRoutes";
import ProtectRoute from "@/components/ProtectRoute.tsx";
import useAppTheme from "@/hooks/useAppTheme.tsx";
import Loader from "@/components/UI/Loader.tsx";
import { setTheme } from "@/store/reducers/settingsReducer.ts";
import type { ThemeVariant } from "@/types/Settings.ts";
import publicRouter from "@/routes/PublicRoutes";
import { useChangeTimer } from "@/hooks/useChangeTimer.tsx";
import Modal from "@/components/Modal.tsx";
import Button from "@/components/UI/Button.tsx";
import { setIsRestTime } from "@/store/reducers/sessionReducer.ts";
import { Timer } from "@/components/UI/Timer.tsx";
import { stringToTime } from "@/helpers/stringToTime.ts";
import { fetchChangeUser } from "@/store/reducers/actionCreator/userAction.ts";

export default function () {
  useChangeTimer();
  const { isAuth, isLoading, user } = useAppSelector(
    (state) => state.slicesReducer.auth,
  );
  const restTimerId = useRef<number>(null);

  const { isRestTime } = useAppSelector((state) => state.slicesReducer.session);
  const { restTime } = useAppSelector((state) => state.slicesReducer.settings);
  const [restTimerTime, setRestTimerTime] = useState<number>(0);

  useEffect(() => {
    setRestTimerTime(stringToTime(restTime));
  }, [restTime]);

  useEffect(() => {
    setInterval(() => {
      if (user?.all_time !== undefined) {
        dispatch(fetchChangeUser({ all_time: user.all_time + 60000 }));
      }
    }, 60000);
  }, [user?.all_time]);

  useEffect(() => {
    if (isRestTime) {
      restTimerId.current = setInterval(() => {
        setRestTimerTime((prevState) => prevState - 1000);
      }, 1000);
    }

    return () => {
      if (restTimerId.current) clearTimeout(restTimerId.current);
    };
  }, [isRestTime]);

  const onFinishRest = () => {
    dispatch(setIsRestTime(false));
    setRestTimerTime(stringToTime(restTime));
  };

  useEffect(() => {
    if (restTimerTime < 0) {
      onFinishRest();
    }
  }, [restTimerTime]);

  useAppTheme();
  const dispatch = useAppDispatch();
  const accesstoken = localStorage.getItem("token");
  const deviceTheme = localStorage.getItem("theme");

  useEffect(() => {
    if (accesstoken) {
      dispatch(fetchCheckAuth());
    }
    if (deviceTheme) {
      dispatch(setTheme(deviceTheme as ThemeVariant));
    }
  }, []);

  window.addEventListener("beforeunload", () => {
    return false;
  });

  const protectPages = protectRouter.map((router) => {
    return (
      <Route key={router.path} path={router.path} element={router.element} />
    );
  });

  const publicPages = publicRouter.map((router) => {
    return (
      <Route key={router.path} path={router.path} element={router.element} />
    );
  });

  function getContent() {
    if (isLoading) {
      return (
        <div className="absolute flex items-center justify-center w-screen h-screen bg-white dark:bg-seashell-950 top-0 left-0">
          <Loader />
        </div>
      );
    }

    return (
      <>
        <Routes>
          {!isAuth && publicPages}
          <Route element={<ProtectRoute isAuthenticated={isAuth} />}>
            {protectPages}
          </Route>
        </Routes>
        <Modal active={isRestTime} variant={"base"} onOverlayClick={() => {}}>
          <div className="grid gap-y-6">
            <Timer
              isRun={isRestTime}
              description={"Rest time"}
              time={restTimerTime}
            />
            <div className="mx-auto">
              <Button onClick={onFinishRest}>Закончить перерыв</Button>
            </div>
          </div>
        </Modal>
      </>
    );
  }

  return getContent();
}
