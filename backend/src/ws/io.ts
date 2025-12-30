import { Server as Engine } from "@socket.io/bun-engine";
import { Server } from "socket.io";

export const engine = new Engine({ path: "/socket.io/" })

// Create io server
export const io = new Server({
  cors: { origin: "*", methods: ["GET", "POST"] }
})

// Bind io server to bun engine
io.bind(engine);
