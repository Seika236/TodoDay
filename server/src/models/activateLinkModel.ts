import { model, Schema } from "mongoose";
import type { ActivationLinkDocument } from "../types/ActivationLink.js";

const ActivationLinkSchema = new Schema<ActivationLinkDocument>({
  user_id: { type: String, ref: "User", unique: true, required: true },
  activation_link: { type: String, unique: true, required: true },
  is_active: { type: Boolean, default: false },
});

export default model<ActivationLinkDocument>(
  "activation_links",
  ActivationLinkSchema,
);
