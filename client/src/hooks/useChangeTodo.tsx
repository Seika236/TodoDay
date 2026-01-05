import { useChangeTodoMutation } from "@/services/TodoService.ts";
import { useEffect, useState } from "react";
import Modal from "@/components/Modal.tsx";
import Text from "@/components/Text.tsx";
import Button from "@/components/UI/Button.tsx";
import useFalidatedInput from "@/components/UI/useValidatedInput.tsx";
import { useDatePicker } from "@/hooks/useDatePicker.tsx";
import type { CardType } from "@/types/Card.ts";

interface UseChangeTodoProps {
  activeTodo: CardType;
}

export function useChangeTodo({ activeTodo }: UseChangeTodoProps) {
  const [changeTodo, { error }] = useChangeTodoMutation();
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const {
    picker,
    setError,
    date,
    setDate,
    error: DatePicerError,
  } = useDatePicker({});
  const [createTodoError, setCreateTodoError] = useState<string>("");
  const {
    value: todoTitle,
    input: titleInput,
    error: titleInputError,
    setValue: setTitleInputValue,
  } = useFalidatedInput({
    name: "todoTitle",
    placeholder: "title",
    validateValues: { max: 18, min: 10, compareList: [activeTodo.title] },
  });
  const {
    value: todoDescription,
    input: descriptionInput,
    error: descriptionInputError,
    setValue: setDescriptionInputValue,
  } = useFalidatedInput({
    name: "todoDescription",
    placeholder: "description",
    validateValues: {
      max: 18,
      min: 10,
      compareList: activeTodo.description
        ? [activeTodo.description]
        : undefined,
    },
  });

  const clearInputValues = () => {
    setIsVisible(false);
    setTitleInputValue("");
    setDescriptionInputValue("");
    setDate(null);
  };

  useEffect(() => {
    if (error) {
      setCreateTodoError("возникла ошибка при попытке создать todo");
    }
  }, [error]);

  const onChangeTodo = () => {
    if (!activeTodo) {
      setError("не выбрана группа для изменений");
      return;
    }
    if (descriptionInputError || titleInputError || DatePicerError) {
      return;
    }
    if (date) {
      clearInputValues();

      changeTodo({
        todo_id: activeTodo.id,
        title: todoTitle,
        description: todoDescription,
        deadline_at: new Date(date).getTime(),
      });
      return;
    }

    changeTodo({
      todo_id: activeTodo.id,
      title: todoTitle,
      description: todoDescription,
    });
  };

  const getChangeTodoModal = () => {
    return (
      <Modal
        active={isVisible}
        onOverlayClick={() => {
          setIsVisible(false);
          clearInputValues();
        }}
      >
        <div className="flex flex-col gap-y-4 justify-center content-center h-full">
          <h2 className="text-3xl mb-auto">Change Todo</h2>
          <div className="flex justify-between items-end">
            <Text variant={"text"}>
              <p>Deadlinde Date</p>
            </Text>
            {picker()}
          </div>
          {titleInput()}
          {descriptionInput()}
          <div className="grid grid-cols-2 gap-x-5 mt-4">
            <Button onClick={onChangeTodo}>Изменить</Button>
            <Button
              onClick={() => {
                clearInputValues();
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
    getChangeTodoModal,
    createTodoError,
    setIsVisible,
  };
}
