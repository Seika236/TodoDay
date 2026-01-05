import { Document } from "mongoose";

export interface LanguageType {
  name: string;
}

export interface LanguageDocument extends LanguageType, Document<string> {}
