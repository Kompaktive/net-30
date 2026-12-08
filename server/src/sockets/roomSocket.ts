import * as roomManager from "../services/roomManager.ts";
import { generateRoomCode } from "../utils/roomCode.ts";
import type { Server, Socket } from "socket.io";
import type {
  CreateRoomCallback,
  JoinRoomCallback,
  JoinRoomPayload,
  RoomPlayer,
  RoomUpdatePayload,
  User,
} from "../models/Room.ts";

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

    try {
      const roomHost: RoomPlayer = {
        id: host.id,
        nickname: host.nickname,
        socketId: socket.id,
        connected: true,
      };
      roomManager.createRoom(roomCode, roomHost);
      socket.join(roomCode);
      broadcastWaitingRooms();
      callback({ roomCode: roomCode });
    } catch (err) {
      console.error(
        `[createRoom] Failed to create room for socket ${socket.id} (hostId: ${host?.id ?? "unknown"}):`,
        err,
      );
      callback({ error: "Unknown error occured." });
    }
  });

  // ---- join room ----
  socket.on("joinRoom", ({ user, roomCode }: JoinRoomPayload, callback: JoinRoomCallback) => {
    // guard to prevent server from crashing in case the frontend forgot to put callback function
    if (typeof callback !== "function") {
      console.error(`[joinRoom] Missing acknowledgment callback from socket ${socket.id}`);
      return;
    }

    if (!roomManager.hasRoom(roomCode)) return callback({ error: "room has expired or doesn't exist." });

    try {
      // remove any other joined room to enforce one active room per socketId
      const joinedRoomCodes = roomManager.getRoomCodesBySocketId(socket.id);
      if (joinedRoomCodes.length) {
        joinedRoomCodes.forEach((joinedRoomCode) => {
          if (roomCode !== joinedRoomCode) {
            const previousJoinedRoom = roomManager.getRoomDetails(joinedRoomCode);
            if (previousJoinedRoom) {
              roomManager.removePlayer(joinedRoomCode, socket.id);
              broadcastWaitingRooms();
              const updatedPreviousJoinedRoom = roomManager.getRoomDetails(joinedRoomCode);
              io.to(joinedRoomCode).emit("roomUpdated", updatedPreviousJoinedRoom);
            }
          }
        });
      }

      const roomPlayer: RoomPlayer = {
        id: user.id,
        nickname: user.nickname,
        socketId: socket.id,
        connected: true,
      };

      const result = roomManager.addPlayer(roomCode, roomPlayer);
      if (!result.ok) return callback({ error: result.error });

      socket.join(roomCode);
      io.to(roomCode).emit("roomUpdated", result.room);
      broadcastWaitingRooms();
      callback({ ok: true });
    } catch (err) {
      console.error(`[joinRoom] Failed to join room ${roomCode} for socket ${socket.id} (userId: ${user.id}):`, err);
      callback({ error: "Unknown error." });
    }
  });

  // ---- leave room ----
  socket.on("leaveRoom", (roomCode: string) => {
    try {
      const result = roomManager.removePlayer(roomCode, socket.id);
      socket.leave(roomCode);

      if (!result.ok) {
        console.error(`[leaveRoom] Failed to leave room ${roomCode} for socket ${socket.id}:`, result.error);
        return;
      }

      if ("room" in result) io.to(roomCode).emit("roomUpdated", result.room);
      broadcastWaitingRooms();
    } catch (err) {
      console.error(`[leaveRoom] Failed to leave room ${roomCode} for socket ${socket.id}:`, err);
    }
  });

  // ---- disconnected ----
  socket.on("disconnect", () => {
    const roomCodes = roomManager.getRoomCodesBySocketId(socket.id);
    if (!roomCodes.length) {
      console.log(`[disconnect] user with socket ${socket.id} hasn't joined any room`);
      return;
    }

    roomCodes.forEach((roomCode) => {
      const room = roomManager.getRoomDetails(roomCode);
      if (!room) {
        console.log(`[disconnect] room ${roomCode} doesn't exist. Skip processing disconnected socket.`);
        return;
      }

      const disconnectedPlayer = room.players.find((player) => player.socketId === socket.id);
      if (disconnectedPlayer) {
        roomManager.handleDisconnectedPlayer({
          socketId: socket.id,
          userId: disconnectedPlayer.id,
          roomCode: roomCode,
          onStatusChange: (updatedRoom) => io.to(room.code).emit("roomUpdated", updatedRoom),
          onRemoved: (_, updatedRoom) => {
            broadcastWaitingRooms();
            io.to(room.code).emit("roomUpdated", updatedRoom);
          },
        });
      }
    });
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
