import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { corsOptions } from "./config/cors.ts";

const PORT: number = 8000;

const app: Express = express();
const server = createServer(app);
const io = new Server(server, { cors: corsOptions });

app.use(cors(corsOptions));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

io.on("connection", (socket) => {
  console.log("a user connected! socket.io");

  socket.on("handshake", (msg) => {
    console.log(msg);
    socket.emit("handshake", `Hello there from http://localhost:${PORT}👋`);
  });

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

server.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
