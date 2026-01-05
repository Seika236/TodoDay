import { stringToTime } from "@/helpers/stringToTime.ts";

export const getTimeForTimer = (
  startAt: number,
  userTime: string,
  timer: number,
  initialTimer: number,
) => {
  const time =
    startAt && userTime
      ? stringToTime(userTime) - timer
      : stringToTime(userTime) - initialTimer;
  if (time < 0) {
    return 0;
  }
  return time;
};
