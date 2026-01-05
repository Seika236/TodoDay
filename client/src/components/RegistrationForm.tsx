import UserIcon from "../assets/icons/user-icon.tsx";
import FormField from "./UI/FormField.tsx";
import PasswordIcon from "../assets/icons/password-icon.tsx";
import Button from "./UI/Button.tsx";
import { type SubmitHandler, useFormContext } from "react-hook-form";
import { useAppDispatch } from "@/hooks/reducer.ts";
import EmailIcon from "@/assets/icons/email-icon.tsx";
import { FormShema } from "@/types/IForm.ts";
import {
  fetchAuthorization,
  fetchDiscordRedirect,
  fetchLogin,
} from "@/store/reducers/actionCreator/authAction.ts";
import { useState } from "react";

export default function () {
  const [isRegistrationPage, setIsRegistrationPage] = useState(false);
  const { handleSubmit, formState } = useFormContext<FormShema>();
  const dispatch = useAppDispatch();

  const onSubmit: SubmitHandler<FormShema> = (data) => {
    if (isRegistrationPage) {
      return dispatch(fetchAuthorization(data));
    }
    dispatch(fetchLogin(data));
  };

  const onDiscordClick = () => {
    dispatch(fetchDiscordRedirect());
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-y-20 ">
        <div className="grid gap-y-2.5">
          <FormField
            placeholder="email"
            variant="email"
            error={formState.errors.email}
          >
            <EmailIcon />
          </FormField>
          <FormField
            placeholder="password"
            variant="password"
            error={formState.errors.password}
          >
            <PasswordIcon />
          </FormField>
          {isRegistrationPage && (
            <FormField placeholder="username" variant="name">
              <UserIcon />
            </FormField>
          )}
        </div>
        <div className="grid gap-y-2.5">
          <Button type="submit">Sign in</Button>
          <span>else</span>
          <Button
            onClick={onDiscordClick}
            type="button"
            color="blue"
            variant="button"
          >
            Discord
          </Button>
          <Button
            type="button"
            color="blue"
            variant="button"
            onClick={() => setIsRegistrationPage((prevState) => !prevState)}
          >
            {isRegistrationPage ? "Login" : "Authorization"}
          </Button>
        </div>
      </div>
    </form>
  );
}
