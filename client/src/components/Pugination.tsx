import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import ArrowRightIcon from "@/assets/icons/arrow-right-icon.tsx";
import ArrowLeftIcon from "@/assets/icons/arrow-left-icon.tsx";

interface PaginationProps {
  currentPage: number;
  pages: number[];
  pageClick: (page: number) => void;
}

export function Pagination({ pages, pageClick, currentPage }: PaginationProps) {
  return pages.length !== 1 ? (
    <ul className="flex self-end items-center -space-x-px mx-auto h-8 text-sm mt-auto">
      {currentPage !== 1 && (
        <li>
          <button
            type="button"
            onClick={() => pageClick(currentPage - 1)}
            className={twMerge(
              clsx(
                "flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white",
              ),
            )}
          >
            <span className="sr-only">Previous</span>
            <ArrowLeftIcon className="icon-size-small" />
          </button>
        </li>
      )}

      {pages.map((page) => {
        return (
          <li key={page}>
            <button
              type="button"
              onClick={() => pageClick(page)}
              className={twMerge(
                clsx(
                  page !== currentPage &&
                    "hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white",
                  "flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 ",
                  page === currentPage &&
                    "border-2 border-pink-400 dark:border-accent-blue border-solid inset-shadow-indigo-500  cursor-not-allowed",
                ),
              )}
            >
              {page}
            </button>
          </li>
        );
      })}
      {currentPage < pages.length && (
        <li>
          <button
            type="button"
            onClick={() => pageClick(currentPage + 1)}
            className={twMerge(
              clsx(
                "flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white",
              ),
            )}
          >
            <span className="sr-only">Next</span>
            <ArrowRightIcon className="icon-size-small" />
          </button>
        </li>
      )}
    </ul>
  ) : undefined;
}
