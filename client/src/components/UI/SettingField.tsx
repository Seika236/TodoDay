import Text from "@/components/Text.tsx";
import type { ReactElement } from "react";

interface SettingsFieldProps {
  icon: () => ReactElement;
  title: string;
  actionElement: () => ReactElement;
}

export default function ({ actionElement, title, icon }: SettingsFieldProps) {
  return (
    <div className="flex flex-row justify-between items-center p-3">
      <Text variant="text-big">
        <div className="flex flex-row items-center gap-x-4">
          <div>{icon()}</div>
          {title}
        </div>
      </Text>
      {actionElement()}
    </div>
  );
}
