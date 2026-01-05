import { type ChangeEvent, useState } from "react";
import { InputFile } from "@/components/UI/InputFile.tsx";
import Modal from "@/components/Modal.tsx";

interface InputFileProps {
  name: string;
  id: string;
  isVisible: boolean;
  onOverlayClick: () => void;
}

export function useInputFile({
  name,
  id,
  isVisible,
  onOverlayClick,
}: InputFileProps) {
  const [file, setFile] = useState<File | null>(null);

  const uploadFile = (event: ChangeEvent<HTMLInputElement>) => {
    const element = event.currentTarget as HTMLInputElement;
    const fileList: FileList | null = element.files;
    if (fileList) {
      setFile(fileList[0]);
    }
  };

  const getInputFile = () => {
    return (
      <Modal
        variant={"base"}
        active={isVisible}
        onOverlayClick={onOverlayClick}
      >
        <InputFile
          name={name}
          id={id}
          onChange={(event) => {
            onOverlayClick();
            uploadFile(event);
          }}
        />
      </Modal>
    );
  };
  return {
    getInputFile,
    file,
  };
}
