import { model, Schema } from "mongoose";
import type { TokenDocument } from "../types/Token.js";

const TokenSchema = new Schema<TokenDocument>({
  user_id: { type: String, ref: "User", unique: true, required: true },
  refreshToken: { type: String, required: true },
  expires_at: { type: Number, required: true },
  created_at: { type: Number, required: true },
});

export default model<TokenDocument>("token", TokenSchema);
