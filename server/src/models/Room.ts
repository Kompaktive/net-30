export type User = {
  id: string;
  nickname: string;
};

export type Player = User & {
  // TODO: add more props
  money: number;
};

export type Room = {
  code: string;
  hostId: string;
  players: User[];
  config: RoomConfig;
  houseRules: HouseRulesConfig;
  status: "WAITING" | "PLAYING" | "FINISHED";
};

export type RoomUpdatePayload = Partial<Omit<Room, "code">>;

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
