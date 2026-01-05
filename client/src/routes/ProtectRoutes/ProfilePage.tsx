import Header from "@/components/Header.tsx";
import Main from "@/components/Main.tsx";
import { ProfileHeader } from "@/components/UI/ProfileHeader.tsx";
import { useState } from "react";
import type { StatisticType } from "@/types/Statistic.ts";
import { StatisticList } from "@/components/StatisticList.tsx";
import ActionButton from "@/components/UI/ActionButton.tsx";
import ActionContainer from "@/components/ActionContainer.tsx";
import MagicWareIcon from "@/assets/icons/magic-ware-icon.tsx";
import { Link } from "react-router";
import { useAppSelector } from "@/hooks/reducer.ts";
import { ProfileTabs } from "@/components/UI/ProfileTabs.tsx";
import { convertAllTime } from "@/helpers/converAllTime.ts";

export default function () {
  const { user } = useAppSelector((state) => state.slicesReducer.auth);
  const { totalTasks } = useAppSelector((state) => state.slicesReducer.profile);
  const [statistic] = useState<StatisticType[]>([
    { title: "Completed tasks", value: user?.completed_tasks || 0 },
    { title: "Total tasks", value: totalTasks },
    { title: "All time", value: convertAllTime(user?.all_time || 0) },
  ]);

  return (
    <>
      <Header variant={"Profile"} />
      <Main className={"pb-20 lg:pb-3"}>
        <div className="main-container__inner lg:mb-5">
          <ProfileHeader
            avatarSrc={{
              src: user?.profile_img || "user-noname.png",
              hasUserAvatar: !!user?.profile_img,
            }}
            userName={user?.name || "User"}
          />
          <StatisticList statistic={statistic} />
          <ProfileTabs />
        </div>
        <ActionContainer>
          <Link to={"/profile/settings"}>
            <ActionButton variant={"magicWand"}>
              <MagicWareIcon className={"icon-size"} />
            </ActionButton>
          </Link>
        </ActionContainer>
      </Main>
    </>
  );
}
