import { FormProvider, useForm } from "react-hook-form";
import type { PropsWithChildren } from "react";
import { EditFormShema } from "../types/IForm.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppSelector } from "@/hooks/reducer.ts";

interface FormProps extends PropsWithChildren {}

export default function ({ children }: FormProps) {
  const { user } = useAppSelector((state) => state.slicesReducer.auth);
  const methods = useForm<EditFormShema>({
    resolver: zodResolver(EditFormShema),
    defaultValues: {
      password: "***********",
      name: user?.name,
      surname: user?.surname,
    },
  });

  return <FormProvider {...methods}>{children}</FormProvider>;
}
