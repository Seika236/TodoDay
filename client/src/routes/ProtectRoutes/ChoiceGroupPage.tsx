import Header from "@/components/Header.tsx";
import Main from "@/components/Main.tsx";
import useInput from "@/hooks/useInput.tsx";
import SearchIcon from "@/assets/icons/search-icon.tsx";
import { useGetTodoGroupsQuery } from "@/services/GroupService.ts";
import { useEffect, useState } from "react";
import type { CardType } from "@/types/Card.ts";
import { Pagination } from "@/components/Pugination.tsx";
import { usePagination } from "@/hooks/usePagination.tsx";
import type { TodoGroupType } from "@/types/TodoGroup.ts";
import { useGetTodosQuery } from "@/services/TodoService.ts";
import { useCardList } from "@/hooks/useCardList.tsx";
import { setActiveGroup } from "@/store/reducers/sessionReducer.ts";
import { useAppDispatch } from "@/hooks/reducer.ts";
import { useNavigate } from "react-router";

export function ChoiceGroupPage() {
  const navigate = useNavigate();
  const { input, value } = useInput({
    name: "choice group",
    icon: () => <SearchIcon className="icon-size" />,
  });
  const dispatch = useAppDispatch();
  const onGroupButtonClick = (card: CardType) => {
    dispatch(setActiveGroup(card.id));
    navigate(-1);
  };
  const { page, limit, getPages, onPageClick } = usePagination({
    initialLimit: 6,
  });

  const { data: todoData } = useGetTodosQuery({ limit: limit, page: page });
  const [cardList, setCardList] = useState<CardType[]>([]);
  const { isFetching, error, data } = useGetTodoGroupsQuery({
    limit: limit,
    page: page,
  });

  const getTodoGroupsList = useCardList({
    value: value,
    error: error,
    cards: cardList,
    isLoading: isFetching,
    variant: "group",
    onCardClick: (card) => onGroupButtonClick(card),
  });

  const calcucateTodos = (group: TodoGroupType) => {
    if (todoData) {
      return todoData.todos.filter((todo) => todo.group_id === group.id).length;
    }
    return 0;
  };

  useEffect(() => {
    if (data) {
      const Cards = data.groups.map((group) => {
        const totalTodos = calcucateTodos(group);
        return {
          id: group.id,
          title: group.name,
          description: `${totalTodos} task`,
          isFavourites: false,
        };
      });

      setCardList(Cards);
    }
  }, [data, limit, page]);

  return (
    <div>
      <Header variant="Choice group" />
      <Main>
        <div className="grid gap-y-2.5 seashell-950/50 ">
          {input()}
          {getTodoGroupsList()}
          {!value && (
            <Pagination
              currentPage={page}
              pages={getPages(limit, data?.total || 1)}
              pageClick={onPageClick}
            />
          )}
        </div>
      </Main>
    </div>
  );
}
