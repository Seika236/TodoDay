import { useEffect, useState } from "react";
import Loader from "@/components/UI/Loader.tsx";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import {
  fetchConfirmEmail,
  fetchDiscordAuthorization,
} from "@/store/reducers/actionCreator/authAction.ts";
import Modal from "@/components/Modal.tsx";
import useFormModal from "@/hooks/useFormModal.tsx";
import { clearError } from "@/store/reducers/authReducer.ts";

export default function () {
  const dispatch = useAppDispatch();
  const navigator = useNavigate();
  const { error } = useAppSelector((state) => state.slicesReducer.auth);
  const [active, setActive] = useState(false);
  const onOkClick = () => {
    setActive(false);
    dispatch(clearError());
    navigator("/login");
  };
  const { getModalFormContent } = useFormModal({
    error,
    setActive,
    onOkClick,
  });
  const { confirmEmail } = useParams();

  const [searchParams] = useSearchParams("code");
  useEffect(() => {
    if (confirmEmail) {
      dispatch(fetchConfirmEmail(confirmEmail));
    }

    const code = searchParams.get("code");
    const state = searchParams.get("state");
    if (code) {
      dispatch(fetchDiscordAuthorization({ code, state }));
    } else {
      navigator(-1);
    }
  }, []);

  const onOverlayClick = () => {
    setActive(false);
    dispatch(clearError());
    navigator("/login");
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <Loader />
      <Modal active={active} onOverlayClick={onOverlayClick}>
        <div className="grid w-full items-center justify-items-center h-full">
          {getModalFormContent()}
        </div>
      </Modal>
    </div>
  );
}
