import { type ChangeEvent } from "react";
import { twMerge } from "tailwind-merge";

interface CheckBoxProps {
  id: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  checked?: boolean;
}

export default function ({ onChange, id, checked }: CheckBoxProps) {
  return (
    <label
      htmlFor={id}
      className={twMerge("flex items-center cursor-pointer relative")}
    >
      <input
        checked={checked}
        type="checkbox"
        id={id}
        className="sr-only checkbox"
        onChange={onChange}
      />
      <div
        className={twMerge(
          "toggle-bg bg-gray-400 border-2 border-gray-200 h-6 w-11 rounded-full",
        )}
      ></div>
    </label>
  );
}
