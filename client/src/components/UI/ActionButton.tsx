import { twMerge } from "tailwind-merge";
import clsx from "clsx";
import type { ReactElement } from "react";

interface ActionButtonProps {
  type?: "button" | "submit";
  variant: "add" | "confirm" | "magicWand" | "running";
  onClick?: () => void;
  disabled?: boolean;
  children?: ReactElement;
}

export default function ({
  onClick,
  type,
  variant,
  children,
  disabled = false,
}: ActionButtonProps) {
  const buttonVariant = {
    add: "relative bg-pink-400 hover:bg-pink-500 active:bg-pink-600 disabled:bg-pink-900 dark:disabled:bg-blue-900 after:absolute before:absolute after:w-[30%] after:md:w-[40%] before:bg-white after:bg-white after:h-0.5 before:w-[30%] before:md:w-[40%] before:h-0.5 before:rotate-90  dark:bg-accent-blue dark:hover:bg-blue-700 dark:active:bg-blue-800",
    confirm:
      "relative bg-pink-400 hover:bg-pink-500 active:bg-pink-600 disabled:bg-pink-900 dark:disabled:bg-blue-900 after:absolute before:absolute after:w-[20%] after:md:w-[30%] before:bg-white after:bg-white after:top-1/2 after:translate-y-1 after:translate-x-[-40%] after:rounded-sm after:h-0.5 after:rotate-45 before:w-[40%] before:top-1/2 before:translate-x-1/4 before:md:w-[50%] before:h-0.5 before:rotate-125 before:rounded-sm  dark:bg-accent-blue dark:hover:bg-blue-700 dark:active:bg-blue-800",
    magicWand:
      " dark:hover:outline-dark bg-seashell-100 dark:bg-seashell-900 dark:outline-dark dark:active:outline-accent-blue",
    running:
      "dark:hover:outline-dark bg-seashell-100 dark:bg-seashell-900 dark:outline-dark dark:active:outline-accent-blue",
  }[variant];

  const buttonDesktop = "lg:mx-auto lg:rounded-xl lg:mb-4";

  return (
    <button
      type={type || "button"}
      disabled={disabled}
      onClick={onClick}
      className={twMerge(
        clsx(
          buttonVariant,
          "flex cursor-pointer w-11 md:w-14 aspect-square rounded-full -outline-offset-40 hover:outline-offset-0 duration-150 items-center  justify-center hover:outline-2 hover:outline-black dark:hover:outline-white",
          buttonDesktop,
        ),
      )}
    >
      {children}
    </button>
  );
}
