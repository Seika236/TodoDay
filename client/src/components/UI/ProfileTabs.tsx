import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import authService from "@/services/AuthService.ts";
import { useAppDispatch } from "@/hooks/reducer.ts";
import { setIsAuth } from "@/store/reducers/authReducer.ts";

interface TabsItem {
  title: string;
  link: string;
}

interface ProfileTabsProps {}

export function ProfileTabs({}: ProfileTabsProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [tabsList] = useState<TabsItem[]>([
    { title: "Home", link: "/Home" },
    { title: "Groups", link: "/Groups" },
    { title: "Settings", link: "/Settings" },
  ]);

  const onLogoutClick = () => {
    const isLogout = confirm("вы действительно хотите выйти?");
    if (isLogout)
      authService.logout().then(() => {
        navigate("/login");
        dispatch(setIsAuth(false));
      });
  };

  return (
    <ul
      className="inline-flex mx-auto  flex-col flex-wrap -mb-px text-sm font-medium items-start gap-y-2.5 text-center min-w-[320px] w-full max-w-[600px]"
      id="default-styled-tab"
      data-tabs-toggle="#default-styled-tab-content"
      data-tabs-active-classes="text-purple-600 hover:text-purple-600 dark:text-purple-500 dark:hover:text-purple-500 border-purple-600 dark:border-purple-500"
      data-tabs-inactive-classes="dark:border-transparent text-gray-500 hover:text-gray-600 dark:text-gray-400 border-gray-100 hover:border-gray-300 dark:border-gray-700 dark:hover:text-gray-300"
      role="tablist"
    >
      {tabsList.map((tab) => {
        return (
          <li key={tab.title} className={"w-full"}>
            <NavLink
              to={tab.link}
              className="inline-flex relative duration-200 bg-transparent border-pink-400 dark:border-accent-blue hover:text-pink-500 dark:hover:shadow-blue-800 border-2 border-solid items-center px-4 py-3 rounded-lg  w-full  hover:bg-white dark:bg-gray-800 dark:hover:bg-gray-800 dark:hover:text-accent-blue  hover:shadow-md shadow-pink-400"
              aria-current="page"
            >
              {tab.title}
            </NavLink>
          </li>
        );
      })}
      <li className={"w-full"}>
        <button
          onClick={onLogoutClick}
          className="inline-flex cursor-pointer relative duration-200 bg-transparent border-pink-400 dark:border-accent-blue hover:text-pink-500 dark:hover:shadow-blue-800 border-2 border-solid items-center px-4 py-3 rounded-lg  w-full  hover:bg-white dark:bg-gray-800 dark:hover:bg-gray-800 dark:hover:text-accent-blue  hover:shadow-md shadow-pink-400"
          aria-current="page"
        >
          logout
        </button>
      </li>
    </ul>
  );
}
