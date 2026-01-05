import { Document } from "mongoose";

export interface SettingsType {
  language_id: string;
  rest_time: string;
  work_time: string;
}

export interface SettingsDocument extends SettingsType, Document<string> {
  user_id: string;
}
