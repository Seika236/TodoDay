import { type ReactNode } from "react";

interface ActionContainerProps {
  children: ReactNode;
}

export default function ({ children }: ActionContainerProps) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 p-3 flex w-fit gap-x-4 lg:contents">
      <div className={"contents lg:flex gap-x-4 w-fit mx-auto"}>{children}</div>
    </div>
  );
}
