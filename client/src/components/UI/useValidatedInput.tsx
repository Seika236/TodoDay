import { type ChangeEvent, type ReactElement, useState } from "react";
import Input from "@/components/UI/Input.tsx";
import Tooltip from "@/components/Tooltip.tsx";
import { UseValidator } from "@/hooks/useValidator.tsx";
import type { Validator } from "@/types/Validator.ts";

interface UseInputProps {
  name: string;
  placeholder?: string;
  icon?: () => ReactElement;
  validateValues: Validator;
}

export default function ({
  name,
  placeholder,
  icon,
  validateValues,
}: UseInputProps) {
  const [value, setValue] = useState("");
  const error = UseValidator({
    value: value,
    ...validateValues,
  });

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return {
    input: () => (
      <div>
        <Input
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
        >
          {icon && icon()}
        </Input>
        {error && (
          <Tooltip>
            <p className="w-max max-w-[300px] md:max-w-[400px] mt-2 p-4 border-gray-200 bg-gray-300 rounded-e-xl rounded-es-xl dark:bg-gray-700">
              {error}
            </p>
          </Tooltip>
        )}
      </div>
    ),
    value,
    error,
    setValue,
  };
}
