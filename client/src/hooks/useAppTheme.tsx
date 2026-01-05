import { useAppSelector } from "@/hooks/reducer.ts";
import { setTheme } from "@/hooks/useTheme.ts";
import { ThemeVariant } from "@/types/Settings.ts";

export default function () {
  const { theme } = useAppSelector((state) => state.slicesReducer.settings);
  const localTheme = localStorage.getItem("theme");
  if (localTheme && ThemeVariant.includes(localTheme as any)) {
    return setTheme(localTheme);
  }
  return setTheme(theme);
}
