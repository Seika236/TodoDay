import Modal from "@/components/Modal.tsx";
import Button from "@/components/UI/Button.tsx";
import { useState } from "react";
import {
  useCreateTodoGroupMutation,
  useRenameTodoGroupMutation,
} from "@/services/GroupService.ts";
import useValidatedInput from "@/components/UI/useValidatedInput.tsx";
import type { RenderGroupButton } from "@/types/TodoGroup.ts";

interface UseCreateTodoGroupProps {
  variant: "create" | "change";
  buttons?: RenderGroupButton[];
  id?: string;
}

export function useActionsTodoGroup({
  variant,
  buttons,
  id,
}: UseCreateTodoGroupProps) {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const { error, value, input } = useValidatedInput({
    name: "group name",
    placeholder: "group name",
    validateValues: {
      min: 6,
      max: 16,
      compareList: buttons?.map((group) => {
        return group.name;
      }),
    },
  });
  const [createGroup, {}] = useCreateTodoGroupMutation();
  const [renameTodoGroup, {}] = useRenameTodoGroupMutation();
  const onCreateGroup = () => {
    setIsVisible(false);
    if (error) {
      return;
    }
    createGroup(value);
  };
  function onChangeGroup() {
    setIsVisible(false);
    if (error) {
      return;
    }
    if (!id) {
      return;
    }

    renameTodoGroup({ name: value, id: id });
  }

  const getCreateTodoGroupModal = () => {
    return (
      <Modal active={isVisible} onOverlayClick={() => setIsVisible(false)}>
        <div className="flex flex-col gap-y-4 justify-center content-center h-full">
          <h2 className="text-3xl mb-auto">Group</h2>
          {input()}
          <div className="grid grid-cols-2 gap-x-5 mt-auto">
            <Button
              onClick={() => {
                variant === "create" ? onCreateGroup() : onChangeGroup();
              }}
            >
              {variant === "create" ? "Создать" : "Переименовать"}
            </Button>
            <Button
              onClick={() => {
                setIsVisible(false);
              }}
              color="gray"
            >
              отмена
            </Button>
          </div>
        </div>
      </Modal>
    );
  };

  return {
    getCreateTodoGroupModal,
    error,
    setIsVisible,
  };
}
