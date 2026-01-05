export const InvalidateVariantsValue = {
  INVALIDACCESSTOKEN: "INVALIDACCESSTOKEN",
  REFRESHEXCEPTION: "REFRESHEXCEPTION",
} as const;
export type InvalidateVariants = keyof typeof InvalidateVariantsValue;

class ApiError extends Error {
  status: number;
  errors: ApiError[] | [];
  type: InvalidateVariants | null;

  constructor(
    message: string,
    status: number,
    errors: any[],
    type: null | InvalidateVariants = null,
  ) {
    super(message);
    this.status = status;
    this.errors = errors;
    this.type = type || null;
  }

  static UNAUTORIZED(message: string = "Необходима авторизация") {
    return new ApiError(message, 401, []);
  }

  static BADREQUEST(
    message: string = "произошла ошибка при обработке запроса, пожалуйста повторите попытку позже",
  ) {
    return new ApiError(message, 400, []);
  }

  static VALIDATIONERROR(errors: any[]) {
    return new ApiError("ошибка валидации", 400, errors);
  }
}

export default ApiError;
