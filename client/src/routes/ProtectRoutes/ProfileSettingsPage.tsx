import Header from "@/components/Header.tsx";
import Main from "@/components/Main.tsx";
import { ProfileHeader } from "@/components/UI/ProfileHeader.tsx";
import { EditForm } from "@/components/EditForm.tsx";
import EditFormContextProvider from "@/hooks/useEditFormContextProvider.tsx";
import MagicWareIcon from "@/assets/icons/magic-ware-icon.tsx";
import { useEffect, useState } from "react";
import { useInputFile } from "@/hooks/useInputFile.tsx";
import Modal from "@/components/Modal.tsx";
import Button from "@/components/UI/Button.tsx";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import { fetchChangeUser } from "@/store/reducers/actionCreator/userAction.ts";
import { setIsLoading } from "@/store/reducers/profileReducer.ts";
import clsx from "clsx";

interface TmpImageType {
  imageURL: string | ArrayBuffer | null | undefined;
  file: File | null;
}

export default function () {
  const { isLoading } = useAppSelector((state) => state.slicesReducer.profile);
  const { user } = useAppSelector((state) => state.slicesReducer.auth);
  const dispatch = useAppDispatch();
  const [isVisibleInputFile, setIsVisibleInputFile] = useState<boolean>(false);
  const [tmpImg, setTmpImg] = useState<TmpImageType>({
    imageURL: "",
    file: null,
  });
  const [isVisiblePreviewProfile, setIsVisiblePreviewProfile] =
    useState<boolean>(false);
  const { file, getInputFile } = useInputFile({
    isVisible: isVisibleInputFile,
    onOverlayClick: () => setIsVisibleInputFile(false),
    name: "profileImage",
    id: "inputProfileId",
  });

  useEffect(() => {
    getTmpImage(file);
  }, [file]);

  const getTmpImage = (file: File | null) => {
    if (!file) {
      return "";
    }

    const fileReader = new FileReader();

    fileReader.onload = (event) => {
      const imageURL = event.target?.result;
      setTmpImg({ imageURL: imageURL, file: file });
      setIsVisiblePreviewProfile(true);
    };
    fileReader.readAsDataURL(file);
  };

  const onSaveProfileImg = () => {
    dispatch(setIsLoading(true));
    const formData = new FormData();
    formData.append("image", tmpImg.file || "");
    dispatch(fetchChangeUser(formData));
    setTmpImg({ imageURL: "", file: null });
    setIsVisiblePreviewProfile(false);
  };

  return (
    <>
      <Header variant={"Profile"} />
      <Main>
        <div className={"grid gap-y-2.5 md:max-w-1/2 mx-auto"}>
          <div className="main-container__inner">
            <div className={"relative"}>
              <ProfileHeader
                avatarSrc={{
                  src:
                    tmpImg?.imageURL || user?.profile_img || "user-noname.png",
                  hasUserAvatar: !!user?.profile_img && !tmpImg?.imageURL,
                }}
                userName={""}
                isNotRedirect={true}
              />
              <div
                onClick={() => setIsVisibleInputFile(true)}
                className={clsx(
                  "duration-200 absolute flex justify-center dark:bg-seashell-900 items-center w-8 cursor-pointer  aspect-square top-8/12 left-7/12 bg-white hover:bg-pink-100 dark:hover:bg-gray-800 active:bg-pink-300 dark:active:bg-gray-900 outline-pink-400 dark:outline-accent-blue outline-1 outline-solid rounded-full ",
                  isLoading && "duration-500 rotate-[360deg] ",
                )}
              >
                <MagicWareIcon className={"icon-size-small"} />
              </div>
            </div>
          </div>
          <EditFormContextProvider>
            <EditForm />
          </EditFormContextProvider>
          {getInputFile()}
        </div>
        <Modal
          active={isVisiblePreviewProfile}
          variant={"transparent"}
          onOverlayClick={() => {
            setTmpImg({ imageURL: "", file: null });
            setIsVisiblePreviewProfile(false);
          }}
        >
          <div className={"grid gap-y-2.5"}>
            <ProfileHeader
              size={50}
              avatarSrc={{
                src: tmpImg?.imageURL || "",
                hasUserAvatar: false,
              }}
              userName={""}
              isNotRedirect={true}
            />
            <div className={"flex justify-center mx-auto max-w-[500px] "}>
              <div className={"min-w-[150px] w-1/2"}>
                <Button variant={"button"} onClick={onSaveProfileImg}>
                  Применить
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      </Main>
    </>
  );
}
