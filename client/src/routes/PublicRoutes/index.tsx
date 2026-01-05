import type { PageType } from "@/types/Router.ts";
import Form from "@/routes/PublicRoutes/FormPage.tsx";
import RedirectPage from "@/routes/PublicRoutes/RedirectPage.tsx";

const publicRouter: PageType[] = [
  { path: "/login", element: <Form /> },
  { path: "/auth/discord", element: <RedirectPage /> },
  { path: "/auth/activate/:confirmEmail", element: <RedirectPage /> },
];

export default publicRouter;
