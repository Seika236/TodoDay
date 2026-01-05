export interface UserObj {
  _id: string;
  is_activate: boolean;
  email: string;
  activateLink: string;
  name: string;
  surname: string;
  profile_img: string;
  completed_tasks: number;
  all_time: number;
}

export interface ChangeData {
  name?: string;
  surname?: string;
  all_time?: number;
  completed_tasks?: number;
  image?: File;
}
