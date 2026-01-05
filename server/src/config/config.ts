import type { DotenvConfigOptions } from "dotenv";

const config: DotenvConfigOptions = {
  path: `.${process.env.NODE_ENV}` + ".env",
};

export default config;
