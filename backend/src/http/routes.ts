import { Elysia } from "elysia"
import cors from "@elysiajs/cors"
import { io } from "../ws/io"

export function registerHttp(app: Elysia) {
  return app
    .use(cors())
    .get("/", () => "Hello Elysia")
    .post("/notify", ({ body }) => {
      io.emit("notify", body)
      return { ok: true }
    })
}
