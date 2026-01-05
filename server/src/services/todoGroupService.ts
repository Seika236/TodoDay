import ApiError from "../exceptions/api-error.ts";
import TodoGroupDTO from "../DTO/TodoGroupDTO.ts";
import TodoGroupModel from "../models/todoGroupModel.ts";
import type { DeleteResult } from "mongoose";
import type { RenameTodoGroupDto } from "../types/TodoGroup.ts";

interface ReturnType extends TodoGroupDTO {
  id: string;
  user_id: string;
}

interface GetAllTodoGroupsReturnType {
  groups: ReturnType[];
  total?: number;
}

interface GetAllTodoGroupsArgs {
  userId: string;
  limit?: number;
  page?: number;
}

type GetTodoGroup = (id: string) => Promise<ReturnType | null>;
type GetTodoGroupByUserId = (
  userId: string,
  groupId: string,
) => Promise<ReturnType | null>;
type GetAllTodoGroups = ({
  userId,
  page,
  limit,
}: GetAllTodoGroupsArgs) => Promise<GetAllTodoGroupsReturnType | []>;
type CreateTodoGroup = (
  todoGroupDto: TodoGroupDTO,
  userId: string,
) => Promise<ReturnType>;
type DeleteTodoGroup = (
  todoGroupId: string | undefined,
) => Promise<DeleteResult>;

type RenameTodoGroup = (
  renameDto: RenameTodoGroupDto,
) => Promise<RenameTodoGroupDto>;

class TodoGroupService {
  getTodoGroup: GetTodoGroup = async function (id) {
    const todoGroup = await TodoGroupModel.findOne({
      _id: id,
    });
    if (!todoGroup) {
      return null;
    }
    return {
      user_id: todoGroup.user_id,
      name: todoGroup.name,
      id: todoGroup._id,
    };
  };

  getTodoGroupByUserId: GetTodoGroupByUserId = async function (
    userId,
    groupId,
  ) {
    const todoGroup = await TodoGroupModel.findOne({
      user_id: userId,
      _id: groupId,
    });
    if (!todoGroup) {
      return null;
    }
    return {
      user_id: todoGroup.user_id,
      name: todoGroup.name,
      id: todoGroup._id,
    };
  };

  getAllTodoGroups: GetAllTodoGroups = async function ({
    userId,
    page,
    limit,
  }) {
    if (page && limit) {
      const filter = {
        user_id: userId,
      };
      const totalDocuments = await TodoGroupModel.find(filter).countDocuments();
      const todoGroups = await TodoGroupModel.find(filter)
        .limit(limit)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });
      if (!todoGroups) {
        return [];
      }
      const responseGroups: ReturnType[] = todoGroups.map((group) => {
        return { user_id: group.user_id, name: group.name, id: group._id };
      });
      return { groups: responseGroups, total: totalDocuments };
    }
    const todoGroups = await TodoGroupModel.find({ user_id: userId });
    if (!todoGroups) {
      return [];
    }
    const responseGroups: ReturnType[] = todoGroups.map((group) => {
      return { user_id: group.user_id, name: group.name, id: group._id };
    });
    return { groups: responseGroups };
  };

  createTodoGroup: CreateTodoGroup = async function (todoGroupDto, userId) {
    const todoGroup = await TodoGroupModel.create({
      ...todoGroupDto,
      user_id: userId,
    });
    if (!todoGroup) {
      throw ApiError.BADREQUEST("не удалось создать группу");
    }
    return {
      user_id: todoGroup.user_id,
      name: todoGroup.name,
      id: todoGroup._id,
    };
  };

  deleteTodoGroup: DeleteTodoGroup = async function (todoGroupId) {
    if (!todoGroupId) {
      throw ApiError.BADREQUEST("не передан todoId");
    }
    const deletedTodoGroup = await TodoGroupModel.deleteOne({
      _id: todoGroupId,
    });
    return deletedTodoGroup;
  };

  renameTodoGroup: RenameTodoGroup = async function (renameDto) {
    const renameTodoGroup = await TodoGroupModel.findOne({
      _id: renameDto.id,
    });
    if (!renameTodoGroup) {
      throw ApiError.BADREQUEST("не удалось найти группу");
    }
    renameTodoGroup.name = renameDto.name;
    await renameTodoGroup.save();
    return renameDto;
  };
}

export default new TodoGroupService();
