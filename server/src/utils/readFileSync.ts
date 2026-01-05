import * as fs from "node:fs";
import path from "node:path";

const readFileSync = (filePath: string) => {
  try {
    const data = fs.readFileSync(path.join(filePath), "utf-8");
    return data;
  } catch (e) {
    console.log(e);
    return "";
  }
};

export default readFileSync;
