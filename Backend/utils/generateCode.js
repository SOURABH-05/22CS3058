import { nanoid } from "nanoid";

const generateCode = () => {
  return nanoid(6); // 6-character unique code
};

export default generateCode;
