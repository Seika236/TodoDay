import { Document } from "mongoose";

export interface ActivationLinkType {
  user_id: string;
  activation_link: string;
  is_active: boolean;
}

export interface ActivationLinkDocument
  extends ActivationLinkType,
    Document<string> {}
