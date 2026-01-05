import type { JwtPayload } from "jsonwebtoken";

export interface UserPayload {
  _id: string;
  email: string;
  name: string;
  activateLink: string;
  is_activate: boolean;
  surname: string;
  profile_img: string;
  completed_tasks: number;
  all_time: number;
}

export interface UserJwtPayload extends JwtPayload, UserPayload {}
