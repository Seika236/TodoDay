import type { UserObj } from "./User.ts";
import type { SettingsServerType } from "@/types/Settings.ts";

export interface ResponseType {
  user: UserObj;
  refreshToken: string;
  accessToken: string;
  settings: SettingsServerType;
}
