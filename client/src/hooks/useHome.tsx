import { useCallback, useEffect, useState } from "react";
import type { CardType } from "@/types/Card.ts";
import type { QueryTodo } from "@/types/ITodo.ts";
import { useAppSelector } from "@/hooks/reducer.ts";

interface UseHomeProps {
  todoData: QueryTodo | undefined;
  limit: number;
  page: number;
}

export function useHome({ todoData, limit, page }: UseHomeProps) {
  const [cardList, setCardList] = useState<CardType[]>([]);
  const { activeGroup } = useAppSelector(
    (state) => state.slicesReducer.session,
  );

  const getFilteredTodoByActiveGroup = useCallback(() => {
    if (!activeGroup) {
      return undefined;
    }
    const filteredCards = cardList.filter((card) => {
      return card.group_id === activeGroup;
    });
    return filteredCards;
  }, [activeGroup, JSON.stringify(cardList)]);

  useEffect(() => {
    if (todoData) {
      if (!todoData.todos) {
        setCardList([]);
        return;
      }
      const Cards: CardType[] = todoData.todos.map((todo) => {
        return {
          group_id: todo.group_id,
          id: todo.id,
          title: todo.title,
          description: todo.description,
          isFavourites: todo.is_favorite,
        };
      });
      setCardList(Cards);
    }
  }, [JSON.stringify(todoData), limit, page]);

  //   useEffect(() => {
  //     if (data) {
  //       const collection = new Set([...renderGroupButtons, ...data.groups]);
  //       setRenderGroupButtons([...Array.from(collection)]);
  //     }
  //   }, [JSON.stringify(data)]);
  //
  //   const getButtonGroups = () => {
  //     if (error) {
  //       return <p>Не удалось найти группы</p>;
  //     }
  //
  //     if (isLoading) {
  //       return <Loader />;
  //     }
  //
  //     return <ButtonGroupsList buttons={renderGroupButtons} />;
  //   };
  //
  //
  return {
    cardList: cardList,
    getFilteredTodoByActiveGroup,
  };
}
