import { DEFAULT_GAME_CONFIG } from "../config/gameConfig.ts";
import type { User, Room, RoomUpdatePayload, RoomOverview, RoomPlayer } from "../models/Room.ts";

const rooms = new Map<string, Room>();

export const hasRoom = (roomCode: string): boolean => {
  return Array.from(rooms.values()).some((room) => room.code === roomCode);
};

export const createRoom = (roomCode: string, host: RoomPlayer) => {
  rooms.set(roomCode, {
    code: roomCode,
    hostId: host.id,
    players: [host],
    config: {
      isVisibleToPublic: false,
      maxPlayers: DEFAULT_GAME_CONFIG.MAX_PLAYERS_PER_ROOM,
    },
    houseRules: {
      startingMoney: DEFAULT_GAME_CONFIG.STARTING_MONEY,
      passingGoSalary: DEFAULT_GAME_CONFIG.PASSING_GO_SALARY,
    },
    status: "WAITING",
  });
};

export const updateRoom = (roomCode: string, newData: RoomUpdatePayload): Room | null => {
  const existingRoom = rooms.get(roomCode);
  if (!existingRoom) return null;

  const updatedRoom: Room = {
    ...existingRoom,
    ...newData,
    config: {
      ...existingRoom.config,
      ...newData.config,
    },
    houseRules: {
      ...existingRoom.houseRules,
      ...newData.houseRules,
    },
  };

  rooms.set(roomCode, updatedRoom);
  return updatedRoom;
};

export const getPublicWaitingRooms = (): RoomOverview[] => {
  return Array.from(rooms.values())
    .filter((room) => room.config.isVisibleToPublic && room.status === "WAITING")
    .map((room) => ({
      code: room.code,
      hostNickname: room.players.find((player) => player.id === room.hostId)?.nickname ?? "-",
      playerCount: room.players.length,
      maxPlayers: room.config.maxPlayers,
      houseRules: room.houseRules,
    }));
};

export const getRoomDetails = (roomCode: string): Room | undefined => rooms.get(roomCode);
