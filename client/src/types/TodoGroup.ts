import { z } from "zod";

export interface TodoGroupType {
  id: string;
  user_id: string;
  name: string;
}

export interface QueryTodoGroup {
  groups: TodoGroupType[];
  total?: number;
}

export interface RenameTodoGroup {
  id: string;
  name: string;
}

export const GroupSchema = z.object({
  name: z
    .string()
    .min(4, { message: "минимум 4 символа" })
    .max(16, { message: "максимум 16 символов" }),
});

export type GroupSchema = z.infer<typeof GroupSchema>;

export interface RenderGroupButton {
  id: string;
  name: string;
}
