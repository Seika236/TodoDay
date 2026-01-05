import type { ChangeEvent } from "react";

interface InputTimerProps {
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  time: string;
  htmlFor: string;
  label: string;
}

export default function ({ time, htmlFor, label, onChange }: InputTimerProps) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white sr-only"
      >
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 end-0 top-0 flex items-center pe-3.5 pointer-events-none"></div>
        <input
          onChange={onChange}
          type="time"
          id={htmlFor}
          className="bg-gray-50 border leading-none border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          min="09:00"
          max="18:00"
          value={time}
          required
        />
      </div>
    </div>
  );
}
