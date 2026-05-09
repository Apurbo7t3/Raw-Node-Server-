import http, { IncomingMessage, Server, ServerResponse } from "http";
import config from "./config";
import { RouteHandler, routes } from "./helper/RouteHandler";
import "./routes";
import dynamicRouteHandler from "./helper/dynamicUrlHandler";

const server: Server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    console.log("Server is running....");

    const method = req.method?.toUpperCase() || "";
    const path = req.url || "";
    const methodMap = routes.get(method);
    const handler: RouteHandler | undefined = methodMap?.get(path);

    if (handler) {
      handler(req, res);
    } else if (dynamicRouteHandler(method, path)) {
      const match = dynamicRouteHandler(method, path);
      (req as any).params = match?.param;
      match?.handler(req, res);
    } else {
      res.writeHead(401, { "content-type": "application/json" });
      res.end({
        sucess: "Failed",
        message: "Undefined path..!",
        path: req.url,
      });
    }

    // if (req.url === "/" && req.method === "GET") {
    //   res.writeHead(200, { "content-type": "application/json" });
    //   res.end(
    //     JSON.stringify({
    //       message: "Welcome to node js server.....",
    //       path: req.url,
    //     }),
    //   );
    // }

    // health route
    // if (req.url === "/api" && req.method === "GET") {
    //   res.writeHead(200, { "content-type": "application/json" });
    //   res.end(
    //     JSON.stringify({
    //       message: "Server is healthy now.....",
    //       path: req.url,
    //     }),
    //   );
    // }

    // post method
    // if (req.url === "/api/user" && req.method === "POST") {
    //   let body: string = "";
    //   res.writeHead(200, { "content-type": "application/json" });

    //   req.on("data", (chunk) => {
    //     body += chunk.toString();
    //   });

    //   req.on("end", () => {
    //     try {
    //       const parseBody: JSON = JSON.parse(body);
    //       console.log(parseBody);
    //       res.end(JSON.stringify({ user: parseBody }));
    //     } catch (error: any) {
    //       console.log(error?.message);
    //     }
    //   });
    // }
  },
);

server.listen(config.port, () => {
  console.log(`${config.env} is running on port ${config.port}`);
});
