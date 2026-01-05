import { type RenderGroupButton } from "@/types/TodoGroup.ts";
import Button from "@/components/UI/Button.tsx";
import Plus from "@/assets/icons/plus-icon.tsx";
import ListIcon from "@/assets/icons/list-icon.tsx";
import { Link } from "react-router";
import { GroupButtonList } from "@/components/GroupButtonList.tsx";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import { setActiveGroup } from "@/store/reducers/sessionReducer.ts";
import { useActionsTodoGroup } from "@/hooks/useCreateTodoGroup.tsx";

interface ButtonGroupsListProps {
  buttons?: RenderGroupButton[];
  onClick?: (groupId: string) => void;
}

export default function ({ buttons, onClick }: ButtonGroupsListProps) {
  const { activeGroup } = useAppSelector(
    (state) => state.slicesReducer.session,
  );
  const { getCreateTodoGroupModal, setIsVisible } = useActionsTodoGroup({
    variant: "create",
    buttons: buttons,
  });
  const dispatch = useAppDispatch();

  const onGroupButtonClick = (button: RenderGroupButton) => {
    dispatch(setActiveGroup(button.id));
    onClick && onClick(button.id);
  };

  const onShowModal = () => {
    setIsVisible(true);
  };

  return (
    <>
      <div className="grid grid-cols-[60%_1fr] md:grid-cols-[70%_1fr] gap-x-5 items-center justify-start">
        <GroupButtonList
          buttons={buttons || []}
          onClick={onGroupButtonClick}
          activeGroup={activeGroup}
        />
        <div className="grid grid-cols-2 justify-center gap-x-3 md:gap-x-4">
          <Button
            type="button"
            variant="circle-sm"
            color="gray"
            onClick={onShowModal}
          >
            <Plus />
          </Button>
          <Link
            className={
              "rounded-[20px] md:rounded-[40px] cursor-pointer px-5 py-3 md:py-4 md:px-7 text-sm md:text-base lg:text-lg bg-seashell-100 hover:outline-pink-400 dark:bg-gray-400 outline-3 outline-solid hover:text-seashell-900 dark:hover:text-white dark:hover:outline-accent-blue text-gray-600 active:bg-slate-500 flex w-full items-center justify-center "
            }
            to={"/groups"}
          >
            <ListIcon className={"icon-size min-w-4"} />
          </Link>
        </div>
      </div>
      {getCreateTodoGroupModal()}
    </>
  );
}
