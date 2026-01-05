import type { EditFormShema, InputEditFormVariant } from "../types/IForm.ts";
import type { UseFormRegister } from "react-hook-form";

export function getInputEditFormVariant(
  register: UseFormRegister<EditFormShema>,
  variant: InputEditFormVariant,
) {
  const inputVariant = {
    surname: register("surname"),
    password: register("password"),
    name: register("name"),
  }[variant];
  return inputVariant;
}
