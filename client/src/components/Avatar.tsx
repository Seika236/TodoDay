import { Link } from "react-router";

interface AvatarInterface {
  avatarSrc: string;
}

export default function ({ avatarSrc }: AvatarInterface) {
  return (
    <Link to={"/profile"}>
      <div className="w-14 duration-200 aspect-square rounded-full outline-1 hover:shadow-md hover:shadow-pink-500 outline-pink-400 hover:outline-solid outline-offset-3 dark:outline-accent-blue dark:hover:shadow-accent-blue">
        <img
          className={
            "aspect-square outline-1 outline-offset-3 outline-pink-400 rounded-full"
          }
          src={avatarSrc}
          alt="User avatar"
        />
      </div>
    </Link>
  );
}
