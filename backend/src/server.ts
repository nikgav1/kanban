import { Elysia } from "elysia";
import { engine, io } from "./ws/io";
import { registerSocketHandlers } from "./ws/register";
import { registerHttp } from "./http/routes";
import { cfg } from "./config/cfg";

export function createApp() {
  registerSocketHandlers(io);

  return registerHttp(new Elysia())
    .all("/socket.io/*", ({ request, server, set }) => {
      if (!server) {
        set.status = 503;
        return "Server not ready";
      }

      // Type cast required due to Elysia/Bun Server type incompatibility
      return engine.handleRequest(request, server as any);
    });
}

export type AppType = ReturnType<typeof createApp>;

export function start(port = cfg.port) {
  const app = createApp().listen({
    port,
    ...engine.handler(),
    idleTimeout: 30,
  });

  return {
    port: app.server!.port,
    app,
    stop() {
      app.stop();
    },
  };
}

