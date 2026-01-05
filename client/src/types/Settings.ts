export const ThemeVariant = ["dark", "light"] as const;
export type ThemeVariant = (typeof ThemeVariant)[number];

export interface SettingsObj {
  language: string;
  restTime: string;
  workTime: string;
}

export interface SettingsServerType {
  language: string;
  rest_time: string;
  work_time: string;
}
