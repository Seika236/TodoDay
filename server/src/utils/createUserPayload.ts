import type { UserDocument } from "../types/User.js";
import type { ActivationLinkType } from "../types/ActivationLink.js";
import type { UserPayload } from "../types/Payloads.js";

type ActivateLinkObj = Omit<ActivationLinkType, "user_id">;

export function createUserPayload(
  user: UserDocument,
  activationLinkObj: ActivateLinkObj,
): UserPayload {
  return {
    email: user.email,
    _id: user._id,
    name: user.name,
    surname: user.surname,
    profile_img: user.profile_img,
    completed_tasks: user.completed_tasks,
    all_time: user.all_time,
    is_activate: activationLinkObj.is_active,
    activateLink: activationLinkObj.activation_link,
  };
}
