import { model, Schema } from "mongoose";
import { type SettingsDocument } from "../types/Settings.ts";

const SettingsSchema = new Schema<SettingsDocument>({
  user_id: { type: String, unique: true, ref: "UserModel" },
  language_id: { type: String, required: true, ref: "language" },
  work_time: { type: String, required: true },
  rest_time: { type: String, required: true },
});

export default model<SettingsDocument>("settings", SettingsSchema);
