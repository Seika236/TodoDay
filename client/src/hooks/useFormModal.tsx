import { twMerge } from "tailwind-merge";
import clsx from "clsx";
import Button from "@/components/UI/Button.tsx";
import Input from "@/components/UI/Input.tsx";
import { clearError } from "@/store/reducers/authReducer.ts";
import { type ChangeEvent, useEffect, useState } from "react";
import { useAppDispatch } from "@/hooks/reducer.ts";
import * as React from "react";
import { fetchResendEmail } from "@/store/reducers/actionCreator/authAction.ts";

interface UseFormModalProps {
  error: string;
  setActive: React.Dispatch<React.SetStateAction<boolean>>;
  onOkClick?: () => void;
}

export default function (props: UseFormModalProps) {
  const { error, setActive, onOkClick } = props;
  const dispatch = useAppDispatch();
  const isShowResendEmailButton = error.includes("не подтвердил почту");
  const [resendEmail, setResendEmail] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (error) {
      setResendEmail(false);
      setActive(true);
    }
  }, [error]);

  const onClick = () => {
    setActive(false);
    dispatch(clearError());
  };

  const onEmailClick = () => {
    setResendEmail(true);
  };

  const onResendEmail = () => {
    setActive(false);
    dispatch(clearError());
    dispatch(fetchResendEmail(email));
    setResendEmail(false);
  };

  const onCangeEmail = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const getModalFormContent = () => {
    if (!resendEmail) {
      return (
        <div className={"grid gap-y-5 justify-items-center"}>
          <h2 className="text-2xl md:text-3xl lg:text-4xl">Notification</h2>
          <p className="text-base lg:text-2xl">{error}</p>
          <div
            className={twMerge(
              clsx(
                "w-1/2 grid-cols-2 grid gap-x-2.5 justify-center",
                !isShowResendEmailButton && "grid-cols-1",
              ),
            )}
          >
            <Button onClick={onOkClick || onClick}>OK</Button>
            {isShowResendEmailButton && (
              <Button onClick={onEmailClick} color="blue">
                email
              </Button>
            )}
          </div>
        </div>
      );
    } else {
      return (
        <div className={"grid  gap-y-5 justify-items-center"}>
          <h2 className="text-2xl md:text-3xl lg:text-4xl">Resend Email</h2>
          <div className="w-full max-w-4xl">
            <Input name="resendEmail" value={email} onChange={onCangeEmail} />
          </div>
          <div
            className={twMerge(
              clsx(
                "w-1/2 grid-cols-2 grid gap-x-2.5 justify-center",
                resendEmail && "grid-cols-1",
              ),
            )}
          >
            <Button onClick={onResendEmail} color="blue">
              Отправить письмо
            </Button>
          </div>
        </div>
      );
    }
  };

  return { getModalFormContent, setResendEmail };
}
