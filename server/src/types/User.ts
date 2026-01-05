import { Document } from "mongoose";

export interface UserType {
  email: string;
  password: string;
}

export interface UserDocument extends UserType, Document<string> {
  name: string;
  surname: string;
  profile_img: string;
  completed_tasks: number;
  all_time: number;
}
