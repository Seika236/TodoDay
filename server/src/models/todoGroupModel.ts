import { model, Schema } from "mongoose";
import type { TodoGroupDocument } from "../types/TodoGroup.ts";

const TodoGroupSchema = new Schema<TodoGroupDocument>({
  user_id: { type: String, required: true, ref: "user" },
  name: { type: String, required: true, unique: true },
});

export default model<TodoGroupDocument>("todo_group", TodoGroupSchema);
