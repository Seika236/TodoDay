import type { FormShema, InputFormVariant } from "../types/IForm.ts";
import type { UseFormRegister } from "react-hook-form";

export function getInputFormVariant(
  register: UseFormRegister<FormShema>,
  variant: InputFormVariant,
) {
  const inputVariant = {
    email: register("email"),
    password: register("password"),
    name: register("name"),
  }[variant];
  return inputVariant;
}
