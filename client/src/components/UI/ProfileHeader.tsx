import Text from "@/components/Text.tsx";
import { Link } from "react-router";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

interface AvatarSrcType {
  src: string | BufferSource;
  hasUserAvatar: boolean;
}

interface ProfileHeaderProps {
  avatarSrc: AvatarSrcType;
  userName: string;
  isNotRedirect?: boolean;
  size?: number;
}

export function ProfileHeader({
  avatarSrc,
  userName,
  isNotRedirect,
  size = 21,
}: ProfileHeaderProps) {
  const getImageUrl = (avatarSrc: AvatarSrcType) => {
    if (avatarSrc.hasUserAvatar) {
      return `${import.meta.env.VITE_API_URL}/${avatarSrc.src}`;
    }
    return `${avatarSrc.src}`;
  };

  return (
    <div className="grid gap-y-4.5 justify-items-center p-2.5">
      {isNotRedirect ? (
        <img
          className="aspect-square outline-1 outline-offset-3 outline-pink-400 dark:outline-accent-blue rounded-full"
          src={getImageUrl(avatarSrc)}
          alt="User avatar"
          style={{ width: `${size * 4}px` }}
        />
      ) : (
        <Link to={"/profileSettings"}>
          <img
            className={twMerge(
              clsx(
                "duration-150 aspect-square outline-1 hover:shadow-md hover:shadow-pink-500 dark:hover:shadow-accent-blue dark:outline-accent-blue outline-pink-400 hover:outline-solid outline-offset-3 rounded-full",
              ),
            )}
            src={getImageUrl(avatarSrc)}
            alt="User avatar"
            style={{ width: `${size * 4}px` }}
          />
        </Link>
      )}
      {userName && (
        <Text variant="text-big">
          <p>{userName}</p>
        </Text>
      )}
    </div>
  );
}
