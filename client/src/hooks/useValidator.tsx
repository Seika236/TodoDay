import { useEffect, useState } from "react";
import type { Validator } from "@/types/Validator.ts";

interface ValidatorProps extends Validator {
  value: string;
}

export function UseValidator({
  value,
  min,
  max,
  compareList,
}: ValidatorProps): string {
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (min) {
      if (value.length < min) {
        return setError(`поле должно содержать не менее ${min} символов`);
      }
    }

    if (max) {
      if (value.length > max) {
        return setError(`поле не должно превышать ${max} символов`);
      }
    }
    if (compareList) {
      const isDublicate = compareList.some((compareValue) => {
        return compareValue === value;
      });
      if (isDublicate) {
        return setError("группа с таким именем уже создана");
      }
    }

    setError("");
  }, [value]);

  return error;
}
