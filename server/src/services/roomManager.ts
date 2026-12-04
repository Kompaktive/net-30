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

export const getRoomCodesBySocketId = (socketId: string): string[] => {
  // ? is returning an array necesssary since the roomCodes will always return single?
  const roomsResult = [...rooms.values()].filter((room) => room.players.some((player) => player.socketId === socketId));
  const roomCodes = roomsResult.map((room) => room.code);
  return roomCodes;
};

export const markPlayerDisconnected = (socketId: string, roomCode?: string) => {
  let roomCodes: string[] = [];

  if (roomCode) roomCodes.push(roomCode);
  else roomCodes = getRoomCodesBySocketId(socketId);

  roomCodes.map((roomCode) => {
    const room = getRoomDetails(roomCode);
    if (!room) return;
    const disconnectedPlayer = room.players.find((player) => player.socketId === socketId);
    if (disconnectedPlayer) disconnectedPlayer.connected = false;
  });
};

type AddPlayerResult = { ok: true; room: Room } | { ok: false; error: string };
export const addPlayer = (roomCode: string, roomPlayer: RoomPlayer): AddPlayerResult => {
  const room = getRoomDetails(roomCode);
  if (!room) return { ok: false, error: "room has expired or doesn't exist." };

  const existingPlayer = room.players.find((player) => player.id === roomPlayer.id);
  if (existingPlayer) {
    existingPlayer.nickname = roomPlayer.nickname;
    existingPlayer.socketId = roomPlayer.socketId;
    existingPlayer.connected = roomPlayer.connected;
    return { ok: true, room };
  }

  if (room.status !== "WAITING") return { ok: false, error: "Game has already started." };

  if (room.players.length >= room.config.maxPlayers) return { ok: false, error: "Room is full." };

  room.players.push({
    id: roomPlayer.id,
    nickname: roomPlayer.nickname,
    socketId: roomPlayer.socketId,
    connected: roomPlayer.connected,
  });

  return { ok: true, room };
};

type RemovePlayerResult = { ok: true; room: Room } | { ok: true; roomDeleted: true } | { ok: false; error: string };
export const removePlayer = (roomCode: string, socketId: string): RemovePlayerResult => {
  const room = getRoomDetails(roomCode);
  if (!room) return { ok: false, error: "room has expired or doesn't exist." };

  const existingPlayer = room.players.find((player) => player.socketId === socketId);
  if (existingPlayer) {
    const updatedPlayerSlot = room.players.filter((player) => player.socketId !== socketId);
    room.players = updatedPlayerSlot;
  } else return { ok: false, error: "player doesn't exist." };

  // delete room if no player in the room
  if (!room.players.length) {
    rooms.delete(roomCode);
    return { ok: true, roomDeleted: true };
  }

  // reassign host
  if (room.hostId === existingPlayer.id) room.hostId = room.players[0].id;

  return { ok: true, room };
};
