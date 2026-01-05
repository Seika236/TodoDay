import type { FormInput, InputEditFormVariant } from "@/types/IForm.ts";
import EditFormField from "@/components/UI/EditFormField.tsx";

interface EditFormListProps {
  inputs: FormInput<InputEditFormVariant>[];
}

export function EditFormList({ inputs }: EditFormListProps) {
  return (
    <ul className="grid gap-y-2.5 w-full">
      {inputs.map((input) => {
        return (
          <li key={input.id}>
            <EditFormField
              type={input.type}
              disabled={input.disabled}
              label={input.label}
              placeholder={input.placeholder}
              variant={input.variant}
            ></EditFormField>
          </li>
        );
      })}
    </ul>
  );
}
