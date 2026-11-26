import * as roomManager from "../services/roomManager.ts";
import { generateRoomCode } from "../utils/roomCode.ts";
import type { Server, Socket } from "socket.io";
import type { RoomUpdatePayload, User } from "../models/Room.ts";

type CreateRoomCallback = (response: { roomCode: string } | { error: string }) => void;

export const registerRoomSocket = (io: Server, socket: Socket) => {
  const broadcastWaitingRooms = () => {
    const rooms = roomManager.getPublicWaitingRooms();
    io.emit("roomsUpdated", rooms);
  };

  // ---- create room ----
  socket.on("createRoom", (host: User, callback: CreateRoomCallback) => {
    // guard to prevent server from crashing in case the frontend forgot to put callback function
    if (typeof callback !== "function") {
      console.error(`[createRoom] Missing acknowledgment callback from socket ${socket.id}`);
      return;
    }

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
  socket.on("joinRoom", async (roomCode: string) => {
    try {
      if (!socket.rooms.has(roomCode)) await socket.join(roomCode);
      // TODO: leave the room if socket.connected is false
      // to make sure the lobby is not full of ghost. this is untested
      // TODO: try this yourself first before asking AI
    } catch (err) {}
  });

  //  ---- update room ----
  socket.on("updateRoom", (roomCode: string, updatedRoom: RoomUpdatePayload) => {
    const room = roomManager.updateRoom(roomCode, updatedRoom);
    if (!room) return;

    broadcastWaitingRooms();
    io.to(room.code).emit("roomUpdated", room);
  });

  // ---- get public waiting room ----
  socket.on("getPublicWaitingRooms", (callback) => {
    const rooms = roomManager.getPublicWaitingRooms();
    callback(rooms);
  });
};
