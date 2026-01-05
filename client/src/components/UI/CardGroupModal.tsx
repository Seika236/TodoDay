import Modal from "@/components/Modal.tsx";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import type { CardType } from "@/types/Card.ts";
import Card from "@/components/Card.tsx";
import { type ReactElement, useState } from "react";
import CalendarIcon from "@/assets/icons/clendar-icon.tsx";
import TrashIcon from "@/assets/icons/trash-icon.tsx";
import type { ModalVariant } from "@/types/Modal.ts";
import { useRemoveTodoGroupMutation } from "@/services/GroupService.ts";
import { useActionsTodoGroup } from "@/hooks/useCreateTodoGroup.tsx";
import type { RenderGroupButton } from "@/types/TodoGroup.ts";
import { setActiveGroup } from "@/store/reducers/sessionReducer.ts";
import { useNavigate } from "react-router";

interface CardTodoModalProps {
  isVisible: boolean;
  onOverlayClick: () => void;
  currentGroup: CardType;
  modalVariant?: ModalVariant;
  groups: CardType[];
}
interface ActionListType {
  name: string;
  icon: () => ReactElement;
  action: (id: string) => void;
}

export function CardGroupModal({
  isVisible,
  onOverlayClick,
  currentGroup,
  modalVariant,
  groups,
}: CardTodoModalProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const RenderGroupButtons: RenderGroupButton[] = groups.map((button) => {
    return { name: button.title, id: button.id };
  });
  const [removeTodoGroup, {}] = useRemoveTodoGroupMutation();
  const { getCreateTodoGroupModal, setIsVisible } = useActionsTodoGroup({
    variant: "change",
    buttons: RenderGroupButtons,
    id: currentGroup.id,
  });
  const [actionList] = useState<ActionListType[]>([
    {
      name: "Rename",
      icon: () => <CalendarIcon className={"icon-size"} />,
      action: () => {
        onOverlayClick();
        setIsVisible(true);
      },
    },

    {
      name: "Remove",
      icon: () => <TrashIcon className={"icon-size"} />,
      action: (id) => {
        onOverlayClick();
        removeTodoGroup(id);
      },
    },
  ]);

  const onGroupButtonClick = (card: CardType) => {
    dispatch(setActiveGroup(card.id));
    navigate(-1);
  };

  const {} = useAppSelector((state) => state.slicesReducer);
  return (
    <>
      <Modal
        active={isVisible}
        onOverlayClick={onOverlayClick}
        variant={modalVariant}
      >
        <div className="grid gap-y-2.5">
          <div onClick={() => onGroupButtonClick(currentGroup)}>
            <Card
              id={currentGroup.id}
              title={currentGroup.title}
              isFavourites={currentGroup.isFavourites}
              description={currentGroup.description}
            />
          </div>
          <div
            className={
              "grid w-9/12 mx-auto px-4 py-1.5 rounded-2xl bg-white dark:bg-slate-800"
            }
          >
            {actionList.map((action) => {
              return (
                <button
                  onClick={() => action.action(currentGroup.id)}
                  className={
                    "flex group relative justify-between py-2.5 cursor-pointer hover:text-pink-500 dark:hover:text-accent-blue"
                  }
                >
                  <div>{action.name} </div>
                  {action.icon()}
                  <span className="absolute -bottom-1 left-1/2 w-0 transition-all duration-300 h-0.5 bg-pink-400 dark:bg-accent-blue group-hover:w-3/6"></span>
                  <span className="absolute -bottom-1 right-1/2 w-0 transition-all duration-300 h-0.5 bg-pink-400 dark:bg-accent-blue group-hover:w-3/6"></span>
                </button>
              );
            })}
          </div>
        </div>
      </Modal>
      {getCreateTodoGroupModal()}
    </>
  );
}
