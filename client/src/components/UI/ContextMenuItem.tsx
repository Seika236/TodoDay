import type { ContextOption } from "@/types/ContextMenu.ts";

type ContextMenuItemProps = {
  contextOption: ContextOption;
  id: string;
};

export function ContextMenuItem({ contextOption, id }: ContextMenuItemProps) {
  return (
    <div className="mx-auto flex w-full max-w-lg items-center justify-center">
      <div className="relative z-10 flex w-full cursor-pointer items-center overflow-hidden rounded-xl border border-gray-200 dark:border-slate-800  p-[1.5px]">
        <div className=" animate-rotate absolute inset-0 h-full w-full  rounded-full bg-[conic-gradient(#FF73FA_20deg,transparent_120deg)]"></div>
        <div className="relative z-20 flex w-full rounded-[0.60rem] bg-white hover:bg-gray-100 dark:bg-seashell-900 dark:text-white dark:hover:bg-slate-800 p-2 text-black justify-center">
          <button
            onClick={() => contextOption.action(id)}
            className="cursor-pointer"
          >
            {contextOption.name}
          </button>
        </div>
      </div>
    </div>
  );
}
