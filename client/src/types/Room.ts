export type User = {
  id: string;
  nickname: string;
};

export type RoomPlayer = User & {
  socketId: string;
  connected: boolean;
};

export type GamePlayer = User &
  RoomPlayer & {
    // TODO: add more props
    money: number;
  };

// for room browser because type Room contains sensitive data (socketId inside players: User[])
export type RoomOverview = {
  code: string;
  hostNickname: string;
  playerCount: number;
  maxPlayers: number;
  houseRules: HouseRulesConfig;
};

export type Room = {
  code: string;
  hostId: string;
  players: RoomPlayer[];
  config: RoomConfig;
  houseRules: HouseRulesConfig;
  kickedPlayers: string[]; // list of userIDs
  status: "WAITING" | "PLAYING" | "FINISHED";
};

export type CreateRoomCallback = (
  response: { roomCode: string } | { error: string },
) => void;
export type RoomUpdatePayload = Partial<
  Omit<Room, "code" | "players" | "kickedPlayers">
>;
export type JoinRoomPayload = { user: User; roomCode: string };
export type JoinRoomCallback = (
  response: { ok: true } | { error: string },
) => void;
export type KickPlayerCallback = (
  response: { ok: true } | { error: string },
) => void;

export type RoomConfig = {
  maxPlayers: number;
  isVisibleToPublic: boolean;
};

export type HouseRule =
  | "FREE_PARKING_JACKPOT"
  | "DOUBLE_SALARY_ON_GO"
  | "NO_AUCTIONS"
  | "FIRST_LAP_IMMUNITY"
  | "NO_JAIL_INCOME";

export type HouseRulesConfig = Partial<Record<HouseRule, boolean>> & {
  startingMoney: number;
  passingGoSalary: number;
};
