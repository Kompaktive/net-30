import { DEFAULT_GAME_CONFIG } from "../config/gameConfig.ts";
import type { Player, Room } from "../models/Room.ts";

const rooms = new Map<string, Room>();

export const hasRoom = (roomCode: string): boolean => {
  return Array.from(rooms.values()).some((room) => room.code === roomCode);
};

export const createRoom = (roomCode: string, host: Player, isVisibleToPublic: boolean) => {
  rooms.set(roomCode, {
    code: roomCode,
    hostId: host.id,
    players: [host],
    config: {
      isVisibleToPublic: isVisibleToPublic,
      maxPlayers: DEFAULT_GAME_CONFIG.MAX_PLAYERS_PER_ROOM,
      startingMoney: DEFAULT_GAME_CONFIG.STARTING_MONEY,
      passingGoSalary: DEFAULT_GAME_CONFIG.PASSING_GO_SALARY,
    },
    houseRules: {},
    status: "WAITING",
  });
};

export const getPublicWaitingRooms = (): Room[] => {
  return Array.from(rooms.values()).filter((room) => room.config.isVisibleToPublic && room.status === "WAITING");
};

export const getRoomDetails = (roomCode: string): Room | undefined => rooms.get(roomCode);
