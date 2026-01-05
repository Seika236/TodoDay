import type { CardType } from "@/types/Card.ts";
import Card from "@/components/Card.tsx";
import { useEffect, useState, type TouchEvent, type MouseEvent } from "react";
import { CardTodoModal } from "@/components/UI/CardTodoModal.tsx";
import type { CardVariantType } from "@/types/ITodo.ts";
import { CardGroupModal } from "@/components/UI/CardGroupModal.tsx";
import { useLongPress } from "@/hooks/useLongPress.tsx";

type CardListProps = {
  cards: CardType[];
  variant: CardVariantType;
  onCardClick: (card: CardType) => void;
};

export function CardList({ cards, variant, onCardClick }: CardListProps) {
  const [currentCard, setCurrentCard] = useState<CardType | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const onShowTodoMenu = (
    e: MouseEvent<HTMLElement> | TouchEvent<HTMLElement>,
  ) => {
    e.preventDefault();

    setIsVisible(true);
  };

  const onShowGroupMenu = (
    e: MouseEvent<HTMLElement> | TouchEvent<HTMLElement>,
  ) => {
    e.preventDefault();

    setIsVisible(true);
  };

  const onOverlayClick = () => {
    setIsVisible(false);
  };

  const setActiveCard = (cardId: string) => {
    const currentCard = cards.find((card) => card.id === cardId);
    if (!currentCard) {
      return;
    }
    setCurrentCard(currentCard);
  };

  const close = () => {
    setIsVisible(false);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  };

  const longPressHandler =
    variant === "todo" ? onShowTodoMenu : onShowGroupMenu;

  const longPressProps = useLongPress({
    onLongPress: longPressHandler,
    onClick: () => {},
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("click", close);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("click", close);
    };
  }, []);

  return (
    <ul
      {...longPressProps}
      onContextMenu={variant === "todo" ? onShowTodoMenu : onShowGroupMenu}
      className="flex flex-col gap-y-2.5 w-full md:max-w-1/2 mx-auto"
    >
      {cards.map((card) => {
        return (
          <li
            data-testid="cardItem"
            onClick={() => onCardClick(card)}
            key={card.id}
            onMouseDown={() => setActiveCard(card.id)}
          >
            <Card
              id={card.id}
              isVisible={isVisible}
              title={card.title}
              description={card.description}
              isFavourites={card.isFavourites}
            />
          </li>
        );
      })}
      {currentCard && variant === "todo" ? (
        <CardTodoModal
          modalVariant={"transparent"}
          isVisible={isVisible}
          onOverlayClick={onOverlayClick}
          currentTodo={currentCard}
        />
      ) : (
        currentCard && (
          <CardGroupModal
            groups={cards}
            modalVariant={"transparent"}
            isVisible={isVisible}
            onOverlayClick={onOverlayClick}
            currentGroup={currentCard}
          />
        )
      )}
    </ul>
  );
}
