import $api from "@/http";
import type { SettingsServerType } from "@/types/Settings.ts";
import type { AxiosResponse } from "axios";

type SetUserSettings = (
  settings: SettingsServerType,
) => Promise<AxiosResponse<SettingsServerType>>;

class SettingsService {
  setUserSettings: SetUserSettings = async (settings) => {
    const userSettings = await $api.post<SettingsServerType>(
      `/settings`,
      settings,
    );
    return userSettings;
  };
}

export default new SettingsService();
