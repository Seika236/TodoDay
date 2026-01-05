import { type ChangeEvent, type ReactElement, useState } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

interface InputProps {
  type?: string;
  name: string;
  value: string;
  children?: ReactElement;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

export default function ({
  type,
  name,
  children,
  placeholder,
  onChange,
  value,
}: InputProps) {
  const [focus, setFocus] = useState<boolean>(false);

  const onFocus = () => {
    setFocus((prevState) => !prevState);
  };

  const onBlur = () => {
    setFocus((prevState) => !prevState);
  };

  return (
    <div>
      <div
        className={twMerge(
          clsx(
            "flex ",
            "gap-x-2.5 ",
            "items-center",
            " w-full p-2.5 ",
            "bg-seashell-100",
            "dark:bg-seashell-900",
            "rounded-full duration-50",
            focus
              ? "outline-3 outline-pink-400 bg-white outline-solid dark:outline-accent-blue light-autofill dark:dark-autofill"
              : "",
          ),
        )}
      >
        {children}
        <input
          type={type || "text"}
          name={name}
          onChange={onChange}
          onFocus={onFocus}
          value={value}
          onBlur={() => onBlur()}
          placeholder={placeholder}
          className={clsx(
            "placeholder:text-seashell-950",
            "w-full",
            "dark:placeholder:text-seashell-25",
            "outline-0",
            "placeholder:opacity-100",
            "text-text-sm sm:text-base",
            "lg:text-lg",
          )}
        />
      </div>
    </div>
  );
}
