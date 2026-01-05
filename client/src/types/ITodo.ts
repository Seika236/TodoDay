export interface TodoObj {
  id: string;
  user_id: string;
  title: string;
  group_id: string;
  description: string;
  completed: boolean;
  created_at: number;
  deadline_at: number;
  updated_at: number;
  is_favorite: boolean;
}

export interface QueryTodo {
  todos: TodoObj[];
  total?: number;
}

export type CardVariantType = "todo" | "group";

export interface CreateTodo {
  title: string;
  description: string;
  deadline_at?: number;
  group?: string;
}

export interface ChangeTodo {
  todo_id: string;
  completed?: boolean;
  is_favorite?: boolean;
  title?: string;
  group_id?: string;
  description?: string;
  deadline_at?: number;
}
