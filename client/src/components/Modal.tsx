import { type MouseEvent, type ReactElement, useEffect } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import type { ModalVariant } from "@/types/Modal.ts";

interface ModalProps {
  children: ReactElement;
  active?: boolean;
  onOverlayClick: () => void;
  variant?: ModalVariant;
}

export default function ({
  children,
  active,
  onOverlayClick,
  variant = "base",
}: ModalProps) {
  const onParentClick = () => {
    onOverlayClick();
  };

  const onChildClick = (event: MouseEvent) => {
    event.stopPropagation();
  };

  useEffect(() => {
    if (active) {
      document.body.classList.add("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [active]);

  return (
    active && (
      <div
        style={{ top: `${window.scrollY}px` }}
        onClick={onParentClick}
        className={twMerge(
          clsx(
            "flex justify-center items-center w-full h-full bg-gray-400/30 absolute left-0",
          ),
        )}
      >
        <div
          onClick={onChildClick}
          className={twMerge(
            clsx(
              "z-50 w-full mx-2 md:w-1/2 h-auto max-w-2xl bg-gray-300 dark:bg-gray-700 rounded-2xl p-3",
              variant === "transparent" && "bg-transparent dark:bg-transparent",
            ),
          )}
        >
          {children}
        </div>
      </div>
    )
  );
}
