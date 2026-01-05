import Avatar from "@/components/Avatar.tsx";
import Text from "@/components/Text.tsx";
import { useAppSelector } from "@/hooks/reducer.ts";

export default function () {
  const defaultImage = "user-noname.png";
  const { user } = useAppSelector((state) => state.slicesReducer.auth);

  return (
    <div className="flex justify-between items-center p-3">
      <Text variant="text">
        <div className="flex flex-col gap-1 justify-center text-start">
          <p>Welcome come!</p>
          <p>{user?.name}</p>
        </div>
      </Text>
      <Avatar
        avatarSrc={
          user?.profile_img
            ? `${import.meta.env.VITE_API_URL}/${user.profile_img}`
            : defaultImage
        }
      />
    </div>
  );
}
