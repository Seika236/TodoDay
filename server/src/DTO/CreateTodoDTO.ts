import type { TodoDocument } from "../types/Todo.js";

class CreateTodoDTO {
  id: string;
  user_id: string;
  is_favorite: boolean;
  group_id: string | undefined;
  title: string;
  description: string;
  completed: boolean;
  created_at: number;
  deadline_at: number;
  updated_at: number;

  constructor({
    _id,
    title,
    description,
    deadline_at,
    user_id,
    group_id,
    updated_at,
    created_at,
    completed,
    is_favorite,
  }: TodoDocument) {
    this.id = _id;
    this.user_id = user_id;
    this.group_id = group_id;
    this.title = title;
    this.description = description;
    this.deadline_at = deadline_at;
    this.completed = completed;
    this.created_at = created_at;
    this.updated_at = updated_at;
    this.is_favorite = is_favorite;
  }
}

export default CreateTodoDTO;
