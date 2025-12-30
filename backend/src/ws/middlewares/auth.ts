import type { Socket } from "socket.io";

export function authMiddleware(socket: Socket, next: (err?: Error) => void) {
  // Example socket.handshake.auth?.token
  // For now allow all
  next();
}

