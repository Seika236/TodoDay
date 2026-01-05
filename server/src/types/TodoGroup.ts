import { Document } from "mongoose";

export interface TodoGroupType {
  user_id: string;
  name: string;
}

export interface RenameTodoGroupDto {
  id: string;
  name: string;
}

export interface TodoGroupDocument extends TodoGroupType, Document<string> {}
