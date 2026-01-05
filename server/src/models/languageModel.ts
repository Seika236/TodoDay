import { model, Schema } from "mongoose";
import type { LanguageDocument } from "../types/Language.ts";

const LanguageSchema = new Schema<LanguageDocument>({
  name: { type: String, required: true, unique: true },
});

export default model<LanguageDocument>("language", LanguageSchema);
