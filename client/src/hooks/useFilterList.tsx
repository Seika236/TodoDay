import { useCallback } from "react";
import type { CardType } from "@/types/Card.ts";
import Loader from "@/components/UI/Loader.tsx";
import { CardList } from "@/components/CardList.tsx";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

interface GetTodoListArgs {
  isLoading: boolean;
  error: FetchBaseQueryError | SerializedError | undefined;
  cards: CardType[];
  value?: string;
}

export function useFilterList({
  value,
  error,
  cards,
  isLoading,
}: GetTodoListArgs) {
  const getFilteredGroups = useCallback(
    (value: string | undefined) => {
      if (!value) return;
      return cards.filter((group) => {
        return group.title.toLowerCase().includes(value.toLowerCase());
      });
    },
    [cards],
  );

  const getTodoList = () => {
    if (error || typeof cards === "undefined") {
      return <h2>Ошибка при загрузке</h2>;
    }

    if (isLoading) {
      return <Loader />;
    }

    if (CardList.length === 0) {
      return <h2>не найдено</h2>;
    }
    return (
      <CardList
        cards={getFilteredGroups(value) || cards}
        variant={"group"}
        onCardClick={() => {}}
      />
    );
  };

  return getTodoList;
}
