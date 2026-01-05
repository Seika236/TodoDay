import { type ChangeEvent, type ReactElement, useState } from "react";
import Input from "@/components/UI/Input.tsx";

interface UseInputProps {
  name: string;
  placeholder?: string;
  icon?: () => ReactElement;
}

export default function ({ name, placeholder, icon }: UseInputProps) {
  const [value, setValue] = useState("");

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return {
    input: () => (
      <Input
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      >
        {icon && icon()}
      </Input>
    ),
    value,
  };
}
