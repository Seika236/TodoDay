import { type SubmitHandler, useFormContext } from "react-hook-form";
import {
  type EditFormShema,
  type FormInput,
  type InputEditFormVariant,
} from "@/types/IForm.ts";
import { useState } from "react";
import { EditFormList } from "@/components/EditFormList.tsx";
import ActionButton from "@/components/UI/ActionButton.tsx";
import ActionContainer from "@/components/ActionContainer.tsx";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import { fetchChangeUser } from "@/store/reducers/actionCreator/userAction.ts";
import { setIsLoading } from "@/store/reducers/profileReducer.ts";

type EditFormProps = {};

export function EditForm({}: EditFormProps) {
  const { isLoading } = useAppSelector((state) => state.slicesReducer.profile);
  const { handleSubmit } = useFormContext<EditFormShema>();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.slicesReducer.auth);
  const [editFormInputs] = useState<FormInput<InputEditFormVariant>[]>([
    {
      id: 1,
      label: "Name",
      placeholder: "",
      variant: "name",
      defaultValue: user?.name,
    },
    {
      id: 2,
      label: "Surname",
      defaultValue: user?.surname,
      placeholder: "",
      variant: "surname",
    },
    {
      id: 3,
      label: "Password",
      defaultValue: "***********",
      placeholder: "",
      variant: "password",
      disabled: true,
      type: "password",
    },
  ]);

  const onSubmit: SubmitHandler<EditFormShema> = (data) => {
    dispatch(setIsLoading(true));
    dispatch(fetchChangeUser(data));
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={"grid gap-y-2.5 text-start"}
    >
      <h2>Edit</h2>
      <div className="grid gap-y-20 ">
        <div>
          <EditFormList inputs={editFormInputs} />
        </div>
      </div>
      <ActionContainer>
        <ActionButton
          disabled={isLoading}
          type={"submit"}
          variant={"confirm"}
        ></ActionButton>
      </ActionContainer>
    </form>
  );
}
