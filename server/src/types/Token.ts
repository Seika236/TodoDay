import { Document } from "mongoose";

export interface TokenType {
  user_id: string;
  refreshToken: string;
  created_at: number;
  expires_at: number;
}

export interface TokenDocument extends TokenType, Document<string> {}
