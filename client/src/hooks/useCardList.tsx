import { useCallback } from "react";
import type { CardType } from "@/types/Card.ts";
import Loader from "@/components/UI/Loader.tsx";
import { CardList } from "@/components/CardList.tsx";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";
import type { CardVariantType } from "@/types/ITodo.ts";

interface GetTodoListArgs {
  isLoading: boolean;
  error: FetchBaseQueryError | SerializedError | undefined;
  cards: CardType[];
  value?: string;
  variant: CardVariantType;
  onCardClick: (card: CardType) => void;
}

export function useCardList({
  value,
  error,
  cards,
  isLoading,
  variant,
  onCardClick,
}: GetTodoListArgs) {
  const getFilteredCards = useCallback(
    (value: string | undefined, filteredCards?: CardType[]) => {
      if (!value) return;
      if (filteredCards) {
        return filteredCards.filter((card) => {
          return card.title.toLowerCase().includes(value.toLowerCase());
        });
      }
      return cards.filter((group) => {
        return group.title.toLowerCase().includes(value.toLowerCase());
      });
    },
    [JSON.stringify(cards)],
  );

  const getTodoList = useCallback(
    (filteredList?: CardType[]) => {
      if (error || typeof cards === "undefined") {
        return <h2>Ошибка при загрузке</h2>;
      }
      if (isLoading) {
        return (
          <div className="mx-auto">
            <Loader />
          </div>
        );
      }

      if (CardList.length === 0) {
        return <h2>не найдено</h2>;
      }

      if (filteredList) {
        return (
          <CardList
            onCardClick={onCardClick}
            variant={variant}
            cards={getFilteredCards(value, filteredList) || filteredList}
          />
        );
      }
      return (
        <CardList
          onCardClick={onCardClick}
          variant={variant}
          cards={getFilteredCards(value) || cards}
        />
      );
    },
    [isLoading, JSON.stringify(cards), value],
  );

  return getTodoList;
}
