import type { StatisticType } from "@/types/Statistic.ts";

interface StatisticItemProps extends StatisticType {}

export function StatisticItem({ title, value }: StatisticItemProps) {
  return (
    <div className={"bg-pink-400 dark:bg-accent-blue rounded-xl w-full"}>
      <div className="flex h-[104px] justify-center duration-250 w-full  flex-col-reverse py-2 px-2.5 select-none md:text-nowrap hover:bg-white hover:translate-2 hover:ring-1 ring-pink-400  shadow-pink-400 dark:ring-accent-blue bg-white rounded-xl min-w-[60px]">
        <dt className={"text-seashell-950/50 lg:text-2xs "}>{title}</dt>
        <dd className={"dark:text-seashell-950"}>{value}</dd>
      </div>
    </div>
  );
}
