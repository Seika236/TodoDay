import clsx from "clsx";

interface PauseProps {
  parentClass?: string;
}

export default function ({ parentClass }: PauseProps) {
  const childStyle =
    "transform h-5 md:h-6 w-[9px] md:w-4/5 rounded-sm border-2 border-solid bg-transparent border-gray-600 dark:border-white";

  return (
    <div
      className={clsx(
        "grid grid-cols-2 justify-items-center items-center gap-y-1 w-6 h-6 ",
        parentClass,
      )}
    >
      <div className={childStyle}></div>
      <div className={childStyle}></div>
    </div>
  );
}
