import TodoModel from "../models/todoModel.ts";
import TodoDTO from "../DTO/TodoDTO.ts";
import type { ChangeTodoObj, TodoDocument } from "../types/Todo.ts";
import ApiError from "../exceptions/api-error.ts";
import TodoGroupService from "./todoGroupService.ts";
import CreateTodoDTO from "../DTO/CreateTodoDTO.ts";
import type { DeleteResult } from "mongoose";

const getTodoCreateTodoDTOList = (todos: TodoDocument[] | null) => {
  if (!todos) {
    return null;
  }
  const createTodos = todos.map((todo) => {
    return new CreateTodoDTO(todo);
  });
  return createTodos;
};

const getTodoCreateTodoDTO = (todo: TodoDocument | null) => {
  if (!todo) {
    return todo;
  }
  const createTodoDTO = new CreateTodoDTO(todo);
  return createTodoDTO;
};

interface GetAllTodoReturnType {
  todos: CreateTodoDTO[] | null;
  total?: number;
}

type GetAllTodosArgs = {
  groupId?: string;
  page?: string;
  limit?: string;
  userId: string;
};
type GetTodoById = (id: string) => Promise<CreateTodoDTO | null>;
type GetAllTodos = (
  args: GetAllTodosArgs,
) => Promise<GetAllTodoReturnType | null>;
type CreateTodo = (todoDto: TodoDTO, userId: string) => Promise<CreateTodoDTO>;
type DeleteTodo = (todoId: string | undefined) => Promise<DeleteResult>;
type ChangeTodo = (
  todo: ChangeTodoObj,
  userId: string,
) => Promise<CreateTodoDTO>;

class TodoService {
  getTodoById: GetTodoById = async function (id) {
    const todo = await TodoModel.findOne({ _id: id });
    return getTodoCreateTodoDTO(todo);
  };

  getAllTodo: GetAllTodos = async function ({
    page = 1,
    limit = 5,
    userId,
    groupId,
  }) {
    limit = Number(limit);
    page = Number(page);
    if (groupId) {
      const todoGroup = await TodoGroupService.getTodoGroupByUserId(
        userId,
        groupId,
      );
      if (!todoGroup) {
        throw ApiError.BADREQUEST("не удалось найти группу пользователя");
      }
      const filter = {
        group_id: todoGroup.id,
        user_id: userId,
      };
      const totalDocuments = await TodoModel.find(filter).countDocuments();
      const todos = await TodoModel.find(filter)
        .limit(limit)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });
      return { todos: getTodoCreateTodoDTOList(todos), total: totalDocuments };
    }
    const todos = await TodoModel.find({ user_id: userId })
      .limit(limit || 5)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    const totalDocuments = await TodoModel.find({
      user_id: userId,
    }).countDocuments();
    return { todos: getTodoCreateTodoDTOList(todos), total: totalDocuments };
  };

  deleteTodo: DeleteTodo = async function (todoId) {
    if (!todoId) {
      throw ApiError.BADREQUEST("не передан todoId");
    }
    const deletedTodo = await TodoModel.deleteOne({ _id: todoId });
    return deletedTodo;
  };

  changeTodo: ChangeTodo = async function (todo, userId) {
    const changeTodo = await TodoModel.findOne({ _id: todo.todo_id });
    if (!changeTodo) {
      throw ApiError.BADREQUEST("todo с таким id не существует");
    }
    if (todo.group_id) {
      const group = await TodoGroupService.getTodoGroupByUserId(
        userId,
        todo.group_id,
      );
      if (!group) {
        throw ApiError.BADREQUEST(
          "невозможно привязать todo к несуществующей группе",
        );
      }
      changeTodo.group_id = todo.group_id;
    }
    if (todo.completed) {
      changeTodo.completed = todo.completed;
    }
    if (todo.is_favorite === false || todo.is_favorite === true) {
      changeTodo.is_favorite = todo.is_favorite;
    }
    if (todo.title) {
      changeTodo.title = todo.title;
    }
    if (todo.deadline_at) {
      changeTodo.deadline_at = todo.deadline_at;
    }
    if (todo.description) {
      changeTodo.description = todo.description;
    }
    await changeTodo.save();
    const createTodoDTO = getTodoCreateTodoDTO(changeTodo);
    if (!createTodoDTO) {
      throw ApiError.BADREQUEST();
    }
    return createTodoDTO;
  };

  createTodo: CreateTodo = async function (todoDto, userId) {
    let todo;
    if (todoDto.group) {
      const todoGroup = await TodoGroupService.getTodoGroupByUserId(
        userId,
        todoDto.group,
      );
      if (!todoGroup) {
        throw ApiError.BADREQUEST("не удалось найти группу пользователя");
      }
      todo = await TodoModel.create({
        ...todoDto,
        user_id: userId,
        group_id: todoGroup.id,
      });
      const createTodoDTO = getTodoCreateTodoDTO(todo);
      if (!createTodoDTO) {
        throw ApiError.BADREQUEST();
      }
      return createTodoDTO;
    }
    todo = await TodoModel.create({
      ...todoDto,
      user_id: userId,
      group_id: null,
    });
    const createTodoDTO = getTodoCreateTodoDTO(todo);
    if (!createTodoDTO) {
      throw ApiError.BADREQUEST();
    }
    return createTodoDTO;
  };
}

export default new TodoService();
