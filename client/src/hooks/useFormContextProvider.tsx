import { FormProvider, useForm } from "react-hook-form";
import type { PropsWithChildren } from "react";
import { FormShema } from "../types/IForm.ts";
import { zodResolver } from "@hookform/resolvers/zod";

interface FormProps extends PropsWithChildren {}

export default function ({ children }: FormProps) {
  const methods = useForm<FormShema>({
    resolver: zodResolver(FormShema),
  });

  return <FormProvider {...methods}>{children}</FormProvider>;
}
