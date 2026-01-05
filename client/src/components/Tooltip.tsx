import { type ReactElement, useEffect, useState } from "react";
import clsx from "clsx";

interface TooltipProps {
  children?: ReactElement;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}

export default function ({ children, top, left, right, bottom }: TooltipProps) {
  const [isShow, setIsShow] = useState(false);

  let position = {
    top: "",
    left: "",
    right: "",
    bottom: "",
  };

  if (top) position.top = `${top}%`;
  if (left) position.left = `${left}%`;
  if (right) position.right = `${right}%`;
  if (bottom) position.bottom = `${bottom}%`;

  const onMouseEnter = () => {
    if (isShow) return;
    setIsShow((prevState) => !prevState);
  };

  const onMouseLeave = () => {
    setIsShow((prevState) => !prevState);
  };

  useEffect(() => {
    setIsShow(true);
    setTimeout(() => {
      setIsShow(false);
    }, 400);
  }, []);

  return (
    <div
      role="tooltip"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={position}
      className={clsx(
        "absolute",
        "bg-pink-400 dark:bg-accent-blue rounded-full w-2 h-2 z-10",
      )}
    >
      <div className={clsx("w-full pl-2 ", isShow ? "block" : "hidden")}>
        {children}
      </div>
    </div>
  );
}
