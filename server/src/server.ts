import express, { type Express } from "express";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { roomRoutes } from "./routes/roomRoutes.ts";
import { corsOptions } from "./config/cors.ts";
import { registerRoomSocket } from "./sockets/roomSocket.ts";

const PORT: number = 8000;

const app: Express = express();
const server = createServer(app);
const io = new Server(server, { cors: corsOptions });

app.use(cors(corsOptions));
app.use("/rooms", roomRoutes);

io.on("connection", (socket) => {
  console.log("a user connected! socket.io");

  registerRoomSocket(io, socket);

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

server.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
