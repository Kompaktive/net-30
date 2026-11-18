import * as roomManager from "../services/roomManager.ts";
import { generateRoomCode } from "../utils/roomCode.ts";
import type { Socket } from "socket.io";
import type { Room, User } from "../models/Room.ts";

type CreateRoomCallback = (response: { roomCode: string } | { error: string }) => void;

export const registerRoomSocket = (socket: Socket) => {
  const broadcastWaitingRooms = () => {
    const rooms = roomManager.getPublicWaitingRooms();
    socket.broadcast.emit("roomsUpdated", rooms);
  };

  // ---- create room ----
  socket.on("createRoom", (host: User, callback: CreateRoomCallback) => {
    let roomCode = generateRoomCode();
    let attempts = 0;
    const MAX_ATTEMPTS = 10;
    while (roomManager.hasRoom(roomCode)) {
      if (attempts >= MAX_ATTEMPTS)
        return callback({ error: "Could not generate a unique room code. Please try again." });

      attempts++;
      roomCode = generateRoomCode();
    }

    roomManager.createRoom(roomCode, host);
    socket.join(roomCode);
    broadcastWaitingRooms();
    callback({ roomCode: roomCode });
  });

  // ---- join room ----
  socket.on("joinRoom", (roomCode: string) => {
    socket.join(roomCode);
  });

  // ---- get public waiting room ----
  socket.on("getPublicWaitingRooms", (callback) => {
    const rooms = roomManager.getPublicWaitingRooms();
    callback(rooms);
  });
};
