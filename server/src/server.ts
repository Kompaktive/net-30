import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { corsOptions } from "./config/cors.ts";
import { registerRoomSocket } from "./sockets/roomSocket.ts";

const PORT: number = 8000;

const app: Express = express();
const server = createServer(app);
const io = new Server(server, { cors: corsOptions });

app.use(cors(corsOptions));

io.on("connection", (socket) => {
  console.log("a user connected! socket.io");

  registerRoomSocket(socket);

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

server.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
