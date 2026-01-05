import Loader from "@/components/UI/Loader.tsx";
import ButtonGroupsList from "@/components/ButtonGroupsList.tsx";
import type { RenderGroupButton } from "@/types/TodoGroup.ts";
import { useEffect, useState } from "react";
import { useGetTodoGroupsQuery } from "@/services/GroupService.ts";

type UseButtonGroupsProps = {};

export function useButtonGroups({}: UseButtonGroupsProps) {
  let [renderGroupButtons, setRenderGroupButtons] = useState<
    RenderGroupButton[]
  >([{ name: "All", id: "" }]);
  const { isLoading, error, data } = useGetTodoGroupsQuery({});
  const getButtonGroups = () => {
    if (error) {
      return <p>Не удалось найти группы</p>;
    }

    if (isLoading) {
      return <Loader />;
    }

    return <ButtonGroupsList buttons={renderGroupButtons} />;
  };

  useEffect(() => {
    if (data) {
      const collection = new Set([...renderGroupButtons, ...data.groups]);
      setRenderGroupButtons([...Array.from(collection)]);
    }
  }, [JSON.stringify(data)]);
  return {
    getButtonGroups,
  };
}
