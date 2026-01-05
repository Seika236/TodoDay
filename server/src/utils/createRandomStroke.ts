import * as uuid from "uuid";

type CreateRandomStroke = (start?: string, end?: string) => string;

const createRandomStroke: CreateRandomStroke = (start, end) => {
  let string = uuid.v4();
  if (start) {
    string = start + string;
  }
  if (end) {
    string = string + end;
  }
  return string;
};

export default createRandomStroke;
