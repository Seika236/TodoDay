import { type ReactElement, useState } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { useFormContext } from "react-hook-form";
import type { FieldError } from "react-hook-form";
import { getInputFormVariant } from "../../hooks/useFieldForm.tsx";
import type { FormShema, InputFormVariant } from "@/types/IForm.ts";
import Tooltip from "../Tooltip.tsx";

interface FormFieldProps {
  type?: string;
  children?: ReactElement;
  placeholder?: string;
  variant: InputFormVariant;
  error?: FieldError | undefined;
}

export default function ({
  type,
  children,
  placeholder,
  variant,
  error,
}: FormFieldProps) {
  const { register } = useFormContext<FormShema>();
  const [focus, setFocus] = useState<boolean>(false);

  const errorMessage = `${error?.message}`;

  const inputRegisterVariant = getInputFormVariant(register, variant);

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
          onFocus={onFocus}
          autoComplete="off"
          onBlur={onBlur}
          type={type || "text"}
          name={inputRegisterVariant.name}
          placeholder={placeholder}
          className={clsx(
            "placeholder:text-seashell-950",
            "w-full",
            "dark:placeholder:text-seashell-25",
            "outline-0",
            "placeholder:opacity-600",
            "text-text-sm sm:text-base",
            "lg:text-lg",
          )}
        />
      </div>
      {errorMessage !== "undefined" && (
        <Tooltip>
          <p
            data-testid="errorText"
            className="w-max text-wrap leading-1.5 mt-2 p-4 border-gray-200 bg-gray-300 rounded-e-xl rounded-es-xl dark:bg-gray-700"
          >
            {errorMessage}
          </p>
        </Tooltip>
      )}
    </div>
  );
}
