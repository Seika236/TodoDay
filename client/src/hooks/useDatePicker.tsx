import { useEffect, useState } from "react";
import Tooltip from "@/components/Tooltip.tsx";
import { DatePickerComponent } from "@/components/UI/DatePicker.tsx";

interface UseDatePicker {
  defaultDate?: Date;
}

export function useDatePicker({ defaultDate }: UseDatePicker) {
  const [date, setDate] = useState<Date | null>(
    defaultDate ? defaultDate : null,
  );
  const [error, setError] = useState<string>("");

  const onChangeDate = (date: Date | null) => {
    setDate(date);
  };

  useEffect(() => {
    if (!date) {
      return;
    }
    let nowDate = new Date().getTime();
    if (nowDate > new Date(date).getTime()) {
      setError("дата должна быть меньше текущей даты");
      return;
    }
    setError("");
  }, [date]);

  const getDatePickerComponent = () => {
    return (
      <div className="relative">
        <DatePickerComponent
          className={""}
          onChange={onChangeDate}
          start={date || undefined}
        />
        {error && (
          <Tooltip bottom={-12}>
            <p className="w-max max-w-[200px] mt-2 p-4 border-gray-200 bg-gray-300 rounded-e-xl rounded-es-xl dark:bg-gray-700">
              {error}
            </p>
          </Tooltip>
        )}
      </div>
    );
  };

  return {
    picker: () => getDatePickerComponent(),
    date: date,
    setError: (value: string) => setError(value),
    setDate,
    error,
  };
}
