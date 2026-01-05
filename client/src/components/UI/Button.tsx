import type { ReactElement } from "react";
import type { MouseEvent } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

interface ButtonProps {
  type?: "button" | "submit" | "reset";
  children: string | ReactElement;
  variant?: "button" | "circle" | "circle-sm" | "button-sm";
  color?: "pink" | "blue" | "gray";
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  isActive?: boolean;
}

export default function ({
  type = "button",
  isActive,
  children,
  variant = "button",
  color = "pink",
  onClick,
}: ButtonProps) {
  const buttonColor = {
    pink: "bg-pink-400 hover:bg-pink-600 active:bg-pink-400 dark:bg-accent-blue dark:hover:bg-blue-600 dark:active:bg-accent-blue",
    blue: "bg-accent-blue hover:bg-blue-600 active:bg-accent-blue",
    gray: "bg-seashell-100 hover:outline-pink-400 dark:bg-gray-400 outline-3 outline-solid hover:text-seashell-900 dark:hover:text-white dark:hover:outline-accent-blue text-gray-600 active:bg-slate-500",
  }[color];

  const buttonVariant = {
    button:
      "rounded-[30px] py-3 md:py-4 px-4 text-base md:text-lg lg:text-xl dark:hover:outline-white",
    "button-sm":
      " rounded-[20px] md:rounded-[40px] px-5 py-3 md:py-4 md:px-7 text-sm md:text-base lg:text-lg",
    circle: "rounded-full p-3",
    "circle-sm": "rounded-full p-2.5 md:p-4 h-full",
  }[variant];

  return (
    <div>
      <button
        disabled={isActive}
        className={twMerge(
          clsx(
            buttonVariant,
            "flex w-full items-center justify-center text-seashell-25 cursor-pointer duration-100",
            isActive
              ? "bg-pink-400 cursor-not-allowed dark:bg-accent-blue"
              : buttonColor,
          ),
        )}
        type={type}
        onClick={onClick}
      >
        {children}
      </button>
    </div>
  );
}
