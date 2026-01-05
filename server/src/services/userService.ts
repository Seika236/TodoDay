import UserModel from "../models/userModel.ts";
import type { UserDocument, UserType } from "../types/User.ts";
import ApiError from "../exceptions/api-error.ts";

interface UserSettings {
  name?: string;
  surname?: string;
  completed_tasks?: number;
  all_time?: number;
}

type GetUserById = (id: string) => Promise<UserDocument | null>;
type GetAllUser = () => Promise<UserDocument[] | undefined>;
type GetUserByEmail = (email: string) => Promise<UserDocument | null>;
type CreateUser = (user: UserType) => Promise<UserDocument | undefined>;
type ChangeUserSettings = (
  userId: string,
  settings: UserSettings,
  imageName?: string,
) => Promise<UserDocument | undefined>;

class UserService {
  getUserById: GetUserById = async function (id) {
    const user = await UserModel.findOne({ _id: id });
    return user;
  };

  getAllUsers: GetAllUser = async function () {
    const users = await UserModel.find();
    if (users) {
      return users;
    }
  };

  getUserByEmail: GetUserByEmail = async function (email) {
    const user = await UserModel.findOne({ email });
    return user;
  };

  createUser: CreateUser = async function (user) {
    const createdUser = await UserModel.create(user);
    return createdUser;
  };

  changeUserSettings: ChangeUserSettings = async function (
    userId,
    settings,
    imageName,
  ) {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw ApiError.BADREQUEST("не удалось найти user таким id");
    }

    if (settings.name) {
      user.name = settings.name;
    }
    if (settings.surname) {
      user.surname = settings.surname;
    }

    if (settings.all_time) {
      user.all_time = settings.all_time;
    }

    if (imageName) {
      user.profile_img = imageName;
    }

    if (settings.completed_tasks) {
      user.completed_tasks = settings.completed_tasks;
    }

    await user.save();

    return user;
  };
}

export default new UserService();
