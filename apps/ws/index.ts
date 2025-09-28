import { prisma as PrismaClient } from "db/client";

Bun.serve({
  port: 8081,
  fetch(req, server) {
    if (server.upgrade(req)) {
      return new Response();
    }

    return new Response("Hello, world!");
  },
  websocket: {
    open(ws) {
      console.log("WebSocket connection opened");
    },
    message(ws, message) {
      console.log("WebSocket message received:", message);
      PrismaClient.user.create({
        data: {
          username: Math.random().toString(36).substring(2, 15),
          password: Math.random().toString(36).substring(2, 15),
        },
      });
      ws.send("User created successfully");
    },
    close(ws) {
      console.log("WebSocket connection closed");
    },
  },
});
