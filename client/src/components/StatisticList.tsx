import { StatisticItem } from "@/components/UI/StatisticItem.tsx";
import type { StatisticType } from "@/types/Statistic.ts";

interface StatisticListProps {
  statistic: StatisticType[];
}

export function StatisticList({ statistic }: StatisticListProps) {
  return (
    <div className="w-full mx-auto max-w-[620px]">
      <h2 className="text-start">Statistic</h2>
      <ul className="grid grid-cols-3 mx-auto gap-2.5 justify-center ">
        {statistic.map((statistic) => {
          return (
            <li key={statistic.title}>
              <StatisticItem value={statistic.value} title={statistic.title} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
