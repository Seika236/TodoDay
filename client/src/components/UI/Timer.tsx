import "@/styles/components/Timer.css";
import clsx from "clsx";
import { convertTime } from "@/helpers/convertTimeByTimer.ts";
import Text from "@/components/Text.tsx";

type Props = {
  isRun: boolean;
  description: string;
  time: number;
};

export function Timer({ time, isRun, description }: Props) {
  const center =
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 dark:bg-accent-blue";
  const generalStyles = "bg-pink-400 dark:bg-accent-blue opacity-20 absolute";
  return (
    <div className="flex flex-col items-center justify-center min-w-[250px] min-h-[250px]">
      <div className="relative w-full h-full">
        <div className={clsx("absolute", isRun && "rotating", center)}>
          <div
            className={clsx(
              " w-[183px] h-[171px] rotate-[200deg]",
              center,
              generalStyles,
              !isRun && "rounded-full scale-95",
              isRun && "scale-slow  ellipse",
            )}
          ></div>
        </div>
        <div className={clsx("absolute", isRun && "rotating", center)}>
          <div
            className={clsx(
              " w-[193px] h-[171px] rotate-[150deg]",
              generalStyles,
              center,
              !isRun && "rounded-full scale-95",
              isRun && "scale-second  ellipse",
            )}
          ></div>
        </div>
        <div className={clsx("absolute ", isRun && "rotating", center)}>
          <div
            className={clsx(
              " w-[183px] h-[171px]  ",
              generalStyles,
              center,
              !isRun && "rounded-full scale-105",
              isRun && "scale ellipse",
            )}
          ></div>
        </div>
        <div
          className={clsx(
            "absolute w-[150px] h-[150px] rounded-full bg-pink-400 dark:bg-accent-blue shadow-lg flex items-center justify-center",
            center,
          )}
        >
          <span className="text-white text-2xl font-bold">
            {convertTime(time)}
          </span>
        </div>
      </div>
      <Text variant={"text-large"}>
        <div>{description}</div>
      </Text>
    </div>
  );
}
