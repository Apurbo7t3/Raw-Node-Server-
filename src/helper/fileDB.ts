import fs, { readFileSync } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "./src/data/user.json");
export function readfile() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeFile(user: any) {
  fs.writeFileSync(filePath, JSON.stringify(user, null, 2));
}
export default writeFile;
