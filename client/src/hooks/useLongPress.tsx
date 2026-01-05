import { useCallback, useRef, useState } from "react";
import type { TouchEvent, MouseEvent } from "react";

const LONG_PRESS_THRESHOLD = 500;

type Props = {
  onLongPress: (
    event: TouchEvent<HTMLElement> | MouseEvent<HTMLElement>,
  ) => void;
  onClick: (event: TouchEvent<HTMLElement> | MouseEvent<HTMLElement>) => void;
};

export const useLongPress = ({ onLongPress, onClick }: Props) => {
  const [isLongPress, setIsLongPress] = useState(false);
  const timerRef = useRef<number>(undefined);

  const clearTimer = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = undefined;
    setIsLongPress(false);
  }, []);

  const start = useCallback(
    (event: TouchEvent<HTMLElement> | MouseEvent<HTMLElement>) => {
      if (event.type === "contextmenu") {
        event.preventDefault();
      }

      timerRef.current = setTimeout(() => {
        setIsLongPress(true);
        if (onLongPress) {
          onLongPress(event);
        }
      }, LONG_PRESS_THRESHOLD);
    },
    [onLongPress],
  );

  const stop = useCallback(
    (event: TouchEvent<HTMLElement> | MouseEvent<HTMLElement>) => {
      clearTimer();

      if (!isLongPress && onClick) {
        onClick(event);
      }

      setIsLongPress(false);
    },
    [onClick, isLongPress, clearTimer],
  );

  return {
    onMouseDown: start,
    onMouseUp: stop,
    onMouseLeave: clearTimer,

    onTouchStart: start,
    onTouchEnd: stop,
    onTouchCancel: clearTimer,

    onContextMenu: onLongPress,
  };
};
