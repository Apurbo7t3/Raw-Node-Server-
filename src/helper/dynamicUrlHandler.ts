import { routes } from "./RouteHandler";

function dynamicRouteHandler(method: string, url: string) {
  const methodMap = routes.get(method);
  if (!methodMap) return null;

  const urlParts = url.split("/");
  for (const [route, handler] of methodMap) {
    const routeParts = route.split("/");
    if (routeParts.length !== urlParts.length) continue;
    const param: any = {};
    let mathched = true;

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i]?.startsWith(":")) {
        param[routeParts[i]?.substring(1)!] = urlParts[i];
      } else if (routeParts[i] !== urlParts[i]) {
        mathched = false;
        break;
      }
    }

    if (mathched) {
      return { param, handler };
    }
  }

  return null;
}

export default dynamicRouteHandler;
