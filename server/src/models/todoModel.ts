import { model, Schema } from "mongoose";
import type { TodoDocument } from "../types/Todo.ts";

const TodoSchema = new Schema<TodoDocument>({
  user_id: { type: String, ref: "user", required: true },
  group_id: { type: String, ref: "todo_group" },
  title: { type: String, required: true },
  is_favorite: { type: Boolean, defaultValue: false },
  description: { type: String },
  completed: { type: Boolean, default: false },
  updated_at: { type: Number, default: Date.now },
  created_at: { type: Number, default: Date.now },
  deadline_at: { type: Number },
});

export default model<TodoDocument>("todos", TodoSchema);
