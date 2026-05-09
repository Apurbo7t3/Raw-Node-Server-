import { IncomingMessage } from "http";

async function parseBody(req: IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let body: string = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const parseBody: JSON = JSON.parse(body);
        resolve(body ? parseBody : {});
      } catch (error: any) {
        reject(error);
      }
    });

    req.on("error", reject);
  });
}

export default parseBody;
