import FormField from "@/components/UI/FormField.tsx";
import type { EditFieldType } from "@/types/Profile.ts";

interface EditProfileListProps {
  editFields: EditFieldType[];
}

export function EditProfileList({ editFields }: EditProfileListProps) {
  return (
    <ul>
      {editFields.map((editField) => {
        return (
          <li key={editField.placeholder}>
            <FormField
              type={editField.type}
              variant={editField.variant}
              placeholder={editField.placeholder}
            />
          </li>
        );
      })}
    </ul>
  );
}
