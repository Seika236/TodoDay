import $api from "@/http";
import type { AxiosResponse } from "axios";
import type { ChangeData, UserObj } from "@/types/User.ts";

type ChangeUser = (
  changeData: ChangeData | FormData,
) => Promise<AxiosResponse<UserObj>>;

class UserService {
  setUserSettings: ChangeUser = async (changeData) => {
    const user = await $api.patch<UserObj>(`/users`, changeData);
    return user;
  };
}

export default new UserService();
