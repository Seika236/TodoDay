import type { InputFormVariant } from "@/types/IForm.ts";

export interface EditFieldType {
  type?: string;
  placeholder?: string;
  variant: InputFormVariant;
}
