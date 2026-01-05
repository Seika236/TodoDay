import type { PageType } from "@/types/Router.ts";
import SettingsPage from "@/routes/ProtectRoutes/SettingsPage.tsx";
import ProfilePage from "@/routes/ProtectRoutes/ProfilePage.tsx";
import { ChoiceGroupPage } from "@/routes/ProtectRoutes/ChoiceGroupPage.tsx";
import ProfileSettingsPage from "@/routes/ProtectRoutes/ProfileSettingsPage.tsx";
import TimerPage from "@/routes/ProtectRoutes/TimerPage.tsx";
import HomePage from "@/routes/ProtectRoutes/HomePage.tsx";

const protectRouter: PageType[] = [
  { path: "*", element: <HomePage /> },
  { path: "/settings", element: <SettingsPage /> },
  { path: "/profile", element: <ProfilePage /> },
  { path: "/groups", element: <ChoiceGroupPage /> },
  { path: "/profile/settings", element: <ProfileSettingsPage /> },
  { path: "/timer/:id", element: <TimerPage /> },
];

export default protectRouter;
