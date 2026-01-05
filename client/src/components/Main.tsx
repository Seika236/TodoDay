import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";

interface MainProps {
  children: ReactNode;
  className?: string;
}

export default function ({ children, className }: MainProps) {
  return (
    <main className={twMerge(clsx(className, "main-container"))}>
      {children}
    </main>
  );
}
