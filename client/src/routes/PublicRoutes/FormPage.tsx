import RegistrationForm from "../../components/RegistrationForm.tsx";
import Text from "../../components/Text.tsx";
import FormContextProvider from "../../hooks/useFormContextProvider.tsx";
import { twMerge } from "tailwind-merge";
import Modal from "@/components/Modal.tsx";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import useFormModal from "@/hooks/useFormModal.tsx";
import { clearError } from "@/store/reducers/authReducer.ts";

export default function () {
  const [active, setActive] = useState(false);
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state) => state.slicesReducer.auth);
  const { getModalFormContent } = useFormModal({
    error,
    setActive,
  });

  const onOverlayClick = () => {
    setActive(false);
    dispatch(clearError());
  };

  return (
    <div
      className="flex items-center justify-center h-screen"
      data-testId="formPage"
    >
      <div
        className={twMerge(
          "max-w-2xs md:max-w-sm lg:max-w-md w-full light-autofill dark:dark-autofill",
        )}
      >
        <h1 className="text-[2rem] sm:text-[3rem] lg:text-[3.5rem] pb-10 md:pb-20 uppercase">
          Todo
        </h1>
        <Text variant="text">
          <FormContextProvider>
            <RegistrationForm />
          </FormContextProvider>
        </Text>
        <Modal active={active} onOverlayClick={onOverlayClick}>
          <div className="grid w-full items-center justify-items-center h-full gap-x-3">
            {getModalFormContent()}
          </div>
        </Modal>
      </div>
    </div>
  );
}
