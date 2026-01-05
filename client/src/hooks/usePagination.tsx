import { useCallback, useState } from "react";

interface UsePaginationProps {
  initialLimit?: number;
}
export function usePagination({ initialLimit = 6 }: UsePaginationProps) {
  const [limit] = useState<number>(initialLimit);
  const [page, setPage] = useState<number>(1);
  const onPageClick = (page: number) => {
    setPage(page);
  };
  const getPages = useCallback((limit: number, total: number) => {
    const fullPage = Math.ceil(total / limit);
    let paginationList = [];
    for (let i: number = 1; i <= fullPage; i++) {
      paginationList.push(i);
    }
    if (paginationList.length < 2) {
      return [1];
    }
    return paginationList;
  }, []);
  return {
    page,
    limit,
    getPages,
    onPageClick,
  };
}
