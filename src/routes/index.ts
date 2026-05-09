import writeFile, { readfile } from "../helper/fileDB";
import parseBody from "../helper/parseBody";
import addRoute from "../helper/RouteHandler";
import sendJson from "../helper/sendJson";

addRoute("GET", "/", (req, res) => {
  sendJson(res, 200, {
    message: "Welcome to node js server.....",
    path: req.url,
  });
});

addRoute("GET", "/api", (req, res) => {
  sendJson(res, 200, {
    message: "Server is healthy now.....",
    path: req.url,
  });
});

addRoute("POST", "/api/user", async (req, res) => {
  const data = await parseBody(req);
  const user = readfile();

  const newuser = {
    ...data,
  };
  user.push(newuser);
  writeFile(user);
  sendJson(res, 200, {
    message: `Successfully created ${data.user}`,
  });
});

addRoute("PUT", "/api/user/:id", async (req, res) => {
  const { id } = (req as any).params;
  const users = readfile();
  const data = await parseBody(req);
  const index = users.findIndex((usr: any) => usr.id === Number(id));
  if (index === -1) {
    sendJson(res, 404, {
      message: "No user found.....",
      path: req.url,
    });
  }

  users[index] = {
    ...users[index],
    ...data,
  };
  writeFile(users);
  sendJson(res, 200, {
    message: `User ${id} updated successfully..!`,
  });
});

addRoute("DELETE", "/api/user/:id", async (req, res) => {
  const { id } = (req as any).params;
  const users = readfile();
  const index = users.findIndex((usr: any) => usr.id === Number(id));
  if (index === -1) {
    sendJson(res, 404, {
      message: "No user found.....",
      path: req.url,
    });
  }

  users.splice(index, 1);

  writeFile(users);
  sendJson(res, 200, {
    message: `User ${id} deleted successfully..!`,
  });
});
