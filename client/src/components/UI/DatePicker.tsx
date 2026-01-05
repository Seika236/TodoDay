import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { forwardRef } from "react";

type DatePickerProps = {
  start?: Date;
  onChange: (date: Date | null) => void;
  className?: string;
};

type ExampleCustomInputProps = {
  className?: string;
  value?: string;
  onClick?: () => void;
};

export function DatePickerComponent({
  start,
  onChange,
  className,
}: DatePickerProps) {
  const ExampleCustomInput = forwardRef<
    HTMLButtonElement,
    ExampleCustomInputProps
  >(({ value, onClick, className }, ref) => (
    <button
      type="button"
      className={twMerge(
        clsx(
          "w-[150px] md:w-[200px] h-10 text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-2 focus:ring-pink-400 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 hover:border-gray-200 dark:hover:border-accent-blue dark:focus:ring-gray-700",
          className,
        ),
      )}
      onClick={onClick}
      ref={ref}
    >
      {value}
    </button>
  ));
  return (
    <div className={twMerge(clsx("flex items-center justify-center"))}>
      <DatePicker
        selected={start}
        customInput={<ExampleCustomInput className={className} />}
        startDate={start}
        onChange={(date) => onChange(date)}
        withPortal
      />
    </div>
  );
}
