import { useCreateTodoMutation } from "@/services/TodoService.ts";
import { useEffect, useState } from "react";
import Modal from "@/components/Modal.tsx";
import Text from "@/components/Text.tsx";
import Button from "@/components/UI/Button.tsx";
import useFalidatedInput from "@/components/UI/useValidatedInput.tsx";
import { useDatePicker } from "@/hooks/useDatePicker.tsx";
import { useAppSelector } from "@/hooks/reducer.ts";

export function useCreateTodo() {
  const [createTodo, { error }] = useCreateTodoMutation();
  const { activeGroup } = useAppSelector(
    (state) => state.slicesReducer.session,
  );
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const { picker, setError, date, setDate } = useDatePicker({});
  const [createTodoError, setCreateTodoError] = useState<string>("");
  const {
    value: todoTitle,
    input: titleInput,
    error: titleInputError,
    setValue: setTitleInputValue,
  } = useFalidatedInput({
    name: "todoTitle",
    placeholder: "title",
    validateValues: { max: 18, min: 10 },
  });
  const {
    value: todoDescription,
    input: descriptionInput,
    error: descriptionInputError,
    setValue: setDescriptionInputValue,
  } = useFalidatedInput({
    name: "todoDescription",
    placeholder: "description",
    validateValues: { max: 18, min: 10 },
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

  const onCreateTodo = () => {
    if (descriptionInputError || titleInputError) {
      return;
    }
    if (date) {
      if (new Date().getTime() > new Date(date).getTime()) {
        setError("дата должна быть больше текущей даты");
        return;
      }

      clearInputValues();

      createTodo({
        title: todoTitle,
        description: todoDescription,
        group: activeGroup,
        deadline_at: new Date(date).getTime(),
      });
      return;
    }

    createTodo({
      title: todoTitle,
      description: todoDescription,
      group: activeGroup,
    });
  };
  //создай отдельное модально окно для создания тодо и прокинь его сюда и в cardTodoModal для обновления todo
  const getCreateTodoModal = () => {
    return (
      <Modal
        active={isVisible}
        onOverlayClick={() => {
          setIsVisible(false);
          clearInputValues();
        }}
      >
        <div className="flex flex-col gap-y-4 justify-center content-center h-full">
          <h2 className="text-3xl mb-auto">{"New Todo"}</h2>
          <div className="flex justify-between items-end">
            <Text variant={"text"}>
              <p>Deadlinde Date</p>
            </Text>
            {picker()}
          </div>
          {titleInput()}
          {descriptionInput()}
          <div className="grid grid-cols-2 gap-x-5 mt-4">
            <Button onClick={onCreateTodo}>{"Создать"}</Button>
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
    getCreateTodoModal,
    createTodoError,
    setIsVisible,
  };
}
