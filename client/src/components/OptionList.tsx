import type { OptionType } from "@/types/IForm.ts";

interface OptionListProps {
  options: OptionType[];
}

export default function ({ options }: OptionListProps) {
  return options.map((option) => {
    return (
      <option
        key={option.value}
        value={option.value}
        selected={option.selected}
      >
        {option.name}
      </option>
    );
  });
}
