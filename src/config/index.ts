import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

const config = {
  env: process.env.NODE_ENV ? "Raw node server" : "Simple Server",
  port: process.env.PORT,
};

export default config;
