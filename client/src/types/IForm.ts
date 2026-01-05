import { z } from "zod";
import type { FieldError } from "react-hook-form";

export const FormShema = z.object({
  name: z.string().optional(),
  email: z.email({ message: "неверный формат поля" }),
  password: z
    .string({ message: "в поле должны присутствовать буквы" })
    .min(8, { message: "минимум 8 символов" })
    .max(16, "максимум 16 символов")
    .regex(/^[^A-Z]*[A-Z][^A-Z]*$/, {
      message: "Должна быть ровно одна заглавная латинская буква",
    })
    .regex(/[\W_]/, { message: "Должен быть хотя бы один спецсимвол" }),
});

export const EditFormShema = z.object({
  name: z.string().optional(),
  surname: z.string().optional(),
  password: z.string().optional(),
});

export interface FormInput<T> {
  id: number;
  label?: string;
  type?: string;
  defaultValue?: string;
  variant: T;
  disabled?: boolean;
  placeholder?: string;
  error?: FieldError;
}

export type FormShema = z.infer<typeof FormShema>;
export type EditFormShema = z.infer<typeof EditFormShema>;

export type InputFormVariant = "email" | "password" | "name";
export type InputEditFormVariant = "surname" | "password" | "name";

export interface OptionType {
  name: string;
  value: string;
  selected?: boolean;
}
