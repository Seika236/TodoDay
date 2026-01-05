import { EditProfileList } from "@/components/UI/EditProfileList.tsx";
import { useState } from "react";
import type { EditFieldType } from "@/types/Profile.ts";

interface EditProfileProps {}

export function EditProfile({}: EditProfileProps) {
  const [editFields] = useState<EditFieldType[]>([
    { type: "text", variant: "password" },
    { type: "text", variant: "name" },
  ]);

  return (
    <div>
      <h2>Edit</h2>
      <form>
        <EditProfileList editFields={editFields} />
      </form>
    </div>
  );
}
