import clsx from "clsx";

interface PlusProps {
  parentClass?: string;
}

export default function ({ parentClass }: PlusProps) {
  const childStyle =
    "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-0.5 w-3/5 md:w-4/5 rounded-sm bg-current";

  return (
    <div className={clsx("relative w-6 h-6", parentClass)}>
      <div className={childStyle}></div>
      <div className={clsx(childStyle, "rotate-90")}></div>
    </div>
  );
}
