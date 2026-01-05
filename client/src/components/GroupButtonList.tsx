import Button from "@/components/UI/Button.tsx";
import type { RenderGroupButton } from "@/types/TodoGroup.ts";

type GroupListProps = {
  buttons: RenderGroupButton[];
  onClick: (button: RenderGroupButton, index: number) => void;
  activeGroup: string;
};

export function GroupButtonList({
  buttons,
  onClick,
  activeGroup,
}: GroupListProps) {
  return (
    <div>
      <ul className="flex gap-x-2.5 md:gap-x-3 p-2.5 items-center overflow-x-auto">
        {buttons ? (
          buttons.map((button, index) => {
            return (
              <li key={button.name}>
                <Button
                  isActive={button.id === activeGroup}
                  type="button"
                  color="gray"
                  variant="button-sm"
                  onClick={() => onClick(button, index)}
                >
                  {button.name}
                </Button>
              </li>
            );
          })
        ) : (
          <h2>Не найдено</h2>
        )}
      </ul>
    </div>
  );
}
