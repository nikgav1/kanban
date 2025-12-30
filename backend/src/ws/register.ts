import type { Server } from "socket.io"

export function registerSocketHandlers(io: Server) {
  // middlewares io.use(middleware)

  io.on("connection", (socket) => {
    console.log("Connection established!")
    // attach listeners registerBoard(io, socket)

    socket.on("disconnect", (reason) => {

    })
  })
}
