import type { ReactNode } from "react";

interface TaskRunProps {
  children: ReactNode;
}

export default function ({ children }: TaskRunProps) {
  return (
    <div className={"grid text-start w-full"}>
      <h2>Run</h2>
      {children}
    </div>
  );
}
