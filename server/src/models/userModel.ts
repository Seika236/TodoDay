import { model, Schema } from "mongoose";
import type { UserDocument } from "../types/User.js";

const UserSchema = new Schema<UserDocument>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  surname: { type: String, default: "" },
  name: { type: String, default: "User1" },
  all_time: { type: Number, default: 0 },
  completed_tasks: { type: Number, default: 0 },
  profile_img: { type: String, default: "" },
});

export default model<UserDocument>("user", UserSchema);
