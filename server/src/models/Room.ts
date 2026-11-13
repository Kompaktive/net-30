export type Player = {
  id: string;
  nickname: string;
  money: number;
};

export type Room = {
  code: string;
  hostId: string;
  players: Player[];
  config: RoomConfig;
  houseRules: HouseRulesConfig;
  status: "WAITING" | "PLAYING" | "FINISHED";
};

export type RoomConfig = {
  maxPlayers: number;
  isVisibleToPublic: boolean;
  startingMoney: number;
  passingGoSalary: number;
};

export type HouseRule =
  | "FREE_PARKING_JACKPOT"
  | "DOUBLE_SALARY_ON_GO"
  | "NO_AUCTIONS"
  | "FIRST_LAP_IMMUNITY"
  | "NO_JAIL_INCOME";

export type HouseRulesConfig = Partial<Record<HouseRule, boolean>>;
