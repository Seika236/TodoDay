import type { HeaderVariants } from "@/types/Variants.ts";
import ReverseArrorwIcon from "@/assets/icons/reverse-arrorw-icon.tsx";
import SettingsIcon from "@/assets/icons/settings-icon.tsx";
import { Link } from "react-router";

interface HeaderProps {
  variant: HeaderVariants;
}

export default function ({ variant }: HeaderProps) {
  let isShowArrow = true;
  let isShowSetting = true;

  if (variant === "Home") {
    isShowArrow = false;
  }

  if (
    variant === "Profile" ||
    variant === "Choice group" ||
    variant === "Settings"
  ) {
    isShowSetting = false;
  }

  return (
    <header className="w-full mb-5">
      <div className="main-container">
        <div className="p-2.5 flex items-center ">
          {isShowArrow && (
            <Link to={".."}>
              <ReverseArrorwIcon className="icon-size" />
            </Link>
          )}
          <div className="text-xl md:text-2xl mx-auto lg:text-3xl">
            {variant}
          </div>
          {isShowSetting && (
            <Link to={"/settings"} className={" duration-600 hover:rotate-560"}>
              <SettingsIcon className="icon-size" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
