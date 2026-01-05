import Header from "@/components/Header.tsx";
import Main from "@/components/Main.tsx";
import UserCard from "@/components/UserCard.tsx";
import { useEffect, useState } from "react";
import TaskRun from "@/components/TaskRun.tsx";
import SearchIcon from "@/assets/icons/search-icon.tsx";
import { useGetTodosQuery } from "@/services/TodoService.ts";
import useInput from "@/hooks/useInput.tsx";
import { usePagination } from "@/hooks/usePagination.tsx";
import { Pagination } from "@/components/Pugination.tsx";
import ActionContainer from "@/components/ActionContainer.tsx";
import ActionButton from "@/components/UI/ActionButton.tsx";
import Modal from "@/components/Modal.tsx";
import { useCardList } from "@/hooks/useCardList.tsx";
import { useAppSelector } from "@/hooks/reducer.ts";
import Button from "@/components/UI/Button.tsx";
import { useHome } from "@/hooks/useHome.tsx";
import { useButtonGroups } from "@/hooks/useButtonGroups.tsx";
import { useCreateTodo } from "@/hooks/useCreateTodo.tsx";
import type { CardType } from "@/types/Card.ts";
import { Link, useNavigate } from "react-router";
import Card from "@/components/Card.tsx";
import { useUpdateTotalTasks } from "@/hooks/useUpdateTotalTasks.tsx";

export default function () {
  const navigate = useNavigate();
  const { activeGroup, runTodo } = useAppSelector(
    (state) => state.slicesReducer.session,
  );
  const [isNotificationVisiible, setIsNotificationVisible] =
    useState<boolean>(false);
  const { input, value } = useInput({
    name: "find-todo",
    placeholder: "search",
    icon: () => <SearchIcon className="icon-size-small opacity-50" />,
  });
  const [notificationError, setNotificationError] = useState<string>("");
  const { page, limit, getPages, onPageClick } = usePagination({});
  const {
    isFetching: todoIsLoading,
    error: todoError,
    data: todoData,
  } = useGetTodosQuery({ limit, page, groupId: activeGroup });
  const { getCreateTodoModal, createTodoError, setIsVisible } = useCreateTodo();
  const { cardList, getFilteredTodoByActiveGroup } = useHome({
    limit,
    page,
    todoData,
  });
  useUpdateTotalTasks({ todoData });

  const onCardClick = (card: CardType) => {
    navigate(`/timer/${card.id}`);
  };

  const getTodoList = useCardList({
    onCardClick,
    value: value,
    error: todoError,
    isLoading: todoIsLoading,
    cards: cardList,
    variant: "todo",
  });
  const { getButtonGroups } = useButtonGroups({});

  useEffect(() => {
    if (createTodoError) {
      setNotificationError(createTodoError);
    }

    if (notificationError) {
      setIsNotificationVisible(true);
    }
  }, [notificationError, createTodoError]);

  const onActionButtonClick = () => {
    setIsVisible(true);
  };

  return (
    <>
      <Header variant="Home" />
      <Main className={"pb-14 md:pb-16 lg:pb-3"}>
        <div className="main-container__inner" data-testId="homePage">
          <UserCard />
          <div
            style={{ alignItems: "end" }}
            className={
              "grid flex-col gap-y-5 gap-x-10 md:grid-cols-2 md:justify-between md:items-start"
            }
          >
            {runTodo && (
              <TaskRun>
                <Link to={`/timer/${runTodo.id}`}>
                  <Card
                    isRun={true}
                    id={runTodo.id}
                    title={runTodo.title}
                    isFavourites={runTodo.is_favorite}
                  />
                </Link>
              </TaskRun>
            )}
            {input()}
          </div>
          {getButtonGroups()}
          {getTodoList(getFilteredTodoByActiveGroup())}
          <div className="grid justify-center items-center">
            {!value && (
              <Pagination
                currentPage={page}
                pages={getPages(limit, todoData?.total || 1)}
                pageClick={onPageClick}
              />
            )}
          </div>
        </div>
        <Modal
          active={isNotificationVisiible}
          onOverlayClick={() => setIsNotificationVisible(false)}
        >
          <div>
            <h2 className={"text-4xl mb-3"}>Notification</h2>
            <p className={"text-lg"}>{notificationError}</p>
            <div className={"max-w-2xs mx-auto mt-4"}>
              <Button
                onClick={() => {
                  setIsNotificationVisible((prevState) => !prevState);
                }}
                color="gray"
              >
                отмена
              </Button>
            </div>
          </div>
        </Modal>
        {getCreateTodoModal()}
      </Main>
      <ActionContainer>
        <ActionButton variant="add" onClick={onActionButtonClick} />
      </ActionContainer>
    </>
  );
}
