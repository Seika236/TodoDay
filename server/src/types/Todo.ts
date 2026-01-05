import { Types, Document } from "mongoose";

export interface TodoType {
  user_id: string;
  group_id: string;
  title: string;
  description: string;
  is_favorite: boolean;
  completed: boolean;
  created_at: number;
  deadline_at: number;
  updated_at: number;
}

export interface ChangeTodoObj {
  todo_id: string;
  title?: string;
  completed?: boolean;
  is_favorite?: boolean;
  group_id?: string;
  description?: string;
  deadline_at?: number;
}

export interface TodoDocument extends TodoType, Document<string> {}
