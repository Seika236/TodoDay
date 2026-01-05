import StarIcon from "@/assets/icons/star-icon.tsx";
import Text from "@/components/Text.tsx";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

interface CardProps {
  id: string;
  title: string;
  isRun?: boolean;
  description?: string;
  isFavourites: boolean;
  group_id?: string;
  isVisible?: boolean;
}

export default function Card({
  title,
  description,
  isFavourites,
  isRun,
}: CardProps) {
  return (
    <div
      className={twMerge(
        clsx(
          "text-start duration-200 border-s-2 dark:hover:border-s-accent-blue hover:text-pink-500 dark:hover:text-accent-blue hover:border-s-pink-400 w-full p-2.5 rounded-xl cursor-pointer bg-white dark:bg-seashell-900",
          isRun &&
            "bg-pink-400 text-white dark:bg-accent-blue border-none hover:text-white dark:hover:text-white animate-pulse hover:animate-none dark:hover:shadow-accent-blue/50 dark:shadow-lg hover:shadow-lg hover:shadow-pink-400/50",
        ),
      )}
    >
      <div className="flex px-2.5 justify-between h-10 items-center ">
        <div>
          <h3>{title}</h3>
          <Text variant="text-sm">
            <p className="text-seashell-950/50 dark:text-gray-400">
              {description}
            </p>
          </Text>
        </div>
        {isFavourites && <StarIcon className="icon-size text-yellow-500" />}
      </div>
    </div>
  );
}
