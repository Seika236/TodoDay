import { type ReactElement } from "react";

interface TextProps {
  children: ReactElement;
  variant: "text" | "text-big" | "text-large" | "text-sm";
}

export default function ({ children, variant = "text" }: TextProps) {
  const textVariant = {
    text: "text-sm sm:text-base lg:text-lg",
    "text-big": "text-base sm:text-lg lg:text-xl",
    "text-large": "text-xl sm:text-2xl lg:text-3xl",
    "text-sm": "text-sm",
  }[variant];

  return <div className={textVariant}>{children}</div>;
}
