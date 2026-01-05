import { type ReactElement, useState } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { useFormContext } from "react-hook-form";
import type { EditFormShema, InputEditFormVariant } from "../../types/IForm.ts";
import Tooltip from "../Tooltip.tsx";
import { getInputEditFormVariant } from "@/hooks/useEditFieldForm.tsx";

interface FormFieldProps {
  type?: string;
  children?: ReactElement;
  placeholder?: string;
  variant: InputEditFormVariant;
  label?: string;
  disabled?: boolean;
}

export default function ({
  type,
  children,
  placeholder,
  variant,
  label,
  disabled,
}: FormFieldProps) {
  const { register, formState } = useFormContext<EditFormShema>();
  const [focus, setFocus] = useState<boolean>(false);

  const errorMessage = `${formState.errors[variant]?.message}`;

  const inputRegisterVariant = getInputEditFormVariant(register, variant);

  const onFocus = () => {
    setFocus((prevState) => !prevState);
  };

  const onBlur = () => {
    setFocus((prevState) => !prevState);
  };

  return (
    <div className={"grid gap-y-1 relative"}>
      {label && (
        <label
          className={
            "text-[12px] md:text-sm text-seashell-950/50 ml-2.5 dark:text-seashell-25"
          }
          htmlFor={inputRegisterVariant.name}
        >
          {label}
        </label>
      )}
      <div
        className={twMerge(
          clsx(
            "flex ",
            "gap-x-2.5 ",
            "items-center",
            " w-full p-2.5 ",
            "bg-seashell-100",
            "dark:bg-seashell-900",
            "rounded-full",
            focus
              ? "outline-3 outline-pink-400 bg-white outline-solid dark:outline-accent-blue dark:bg-gray-400"
              : "",
          ),
        )}
      >
        {children}
        <input
          {...inputRegisterVariant}
          disabled={disabled}
          onFocus={onFocus}
          autoComplete="off"
          onBlur={onBlur}
          type={type || "text"}
          placeholder={placeholder}
          className={twMerge(
            clsx(
              "placeholder:text-seashell-950",
              "w-full",
              "dark:placeholder:text-seashell-25 dark:placeholder:opacity-30",
              "outline-0",
              "placeholder:opacity-30",
              "text-text-sm sm:text-base",
              "lg:text-lg",
            ),
          )}
        />
      </div>
      {errorMessage !== "undefined" && (
        <Tooltip top={100}>
          <p className="w-max leading-1.5 mt-2 p-4 border-gray-200 bg-gray-300 rounded-e-xl rounded-es-xl dark:bg-gray-700">
            {errorMessage}
          </p>
        </Tooltip>
      )}
    </div>
  );
}
