import type { ContextOption, CoordsType } from "@/types/ContextMenu.ts";
import { ContextMenuItem } from "@/components/UI/ContextMenuItem.tsx";
import clsx from "clsx";

type ContextMenuProps = {
  options: ContextOption[];
  isVisible: boolean;
  coords: CoordsType;
  id: string;
};

export function ContextMenu({
  options,
  isVisible,
  coords,
  id,
}: ContextMenuProps) {
  function getContextMenu() {
    if (isVisible) {
      return (
        <ul
          className={clsx("absolute grid gap-y-2  rounded-2xl   ")}
          style={{ left: coords.left, top: coords.top }}
        >
          {options.map((option) => {
            return (
              <li key={option.name}>
                <ContextMenuItem id={id} contextOption={option} />
              </li>
            );
          })}
        </ul>
      );
    }
  }

  return getContextMenu();
}
