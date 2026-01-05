import Modal from "@/components/Modal.tsx";
import { useAppSelector } from "@/hooks/reducer.ts";
import type { CardType } from "@/types/Card.ts";
import Card from "@/components/Card.tsx";
import { type ReactElement, useState } from "react";
import StarIcon from "@/assets/icons/star-icon.tsx";
import CalendarIcon from "@/assets/icons/clendar-icon.tsx";
import TrashIcon from "@/assets/icons/trash-icon.tsx";
import type { ModalVariant } from "@/types/Modal.ts";
import {
  useChangeTodoMutation,
  useDeleteTodoMutation,
} from "@/services/TodoService.ts";
import { useChangeTodo } from "@/hooks/useChangeTodo.tsx";
import { Link } from "react-router";

interface CardTodoModalProps {
  isVisible: boolean;
  onOverlayClick: () => void;
  currentTodo: CardType;
  modalVariant?: ModalVariant;
}
interface ActionListType {
  name: string;
  icon: () => ReactElement;
  action: (id: string) => void;
}

export function CardTodoModal({
  isVisible,
  onOverlayClick,
  currentTodo,
  modalVariant,
}: CardTodoModalProps) {
  const [deleteTodo, {}] = useDeleteTodoMutation();
  const [changeTodo, {}] = useChangeTodoMutation();
  const { setIsVisible, getChangeTodoModal } = useChangeTodo({
    activeTodo: currentTodo,
  });
  const [actionList] = useState<ActionListType[]>([
    {
      name: currentTodo.isFavourites ? "Remove favorite" : "Add favorite",
      icon: () => <StarIcon className={"icon-size"} />,
      action: () => {
        onOverlayClick();
        if (currentTodo.isFavourites) {
          return changeTodo({ todo_id: currentTodo.id, is_favorite: false });
        }
        changeTodo({ todo_id: currentTodo.id, is_favorite: true });
      },
    },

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
        deleteTodo(id);
      },
    },
  ]);
  const {} = useAppSelector((state) => state.slicesReducer);
  return (
    <>
      {getChangeTodoModal()}
      <Modal
        active={isVisible}
        onOverlayClick={onOverlayClick}
        variant={modalVariant}
      >
        <div className="grid gap-y-2.5">
          <Link to={`/timer/${currentTodo.id}`}>
            <Card
              id={currentTodo.id}
              title={currentTodo.title}
              isFavourites={currentTodo.isFavourites}
              description={currentTodo.description}
            />
          </Link>
          <div
            className={
              "grid w-9/12 mx-auto px-4 py-1.5 rounded-2xl bg-white dark:bg-slate-800"
            }
          >
            {actionList.map((action) => {
              return (
                <button
                  onClick={() => action.action(currentTodo.id)}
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
    </>
  );
}
