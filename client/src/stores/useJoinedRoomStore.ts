import { create } from "zustand";

type JoinedRoomState = {
  joinedRoomCode: string;
  setJoinedRoomCode: (roomCode: string) => void;
  clearJoinedRoomCode: () => void;
};

export const useJoinedRoomStore = create<JoinedRoomState>((set) => ({
  joinedRoomCode: "",
  setJoinedRoomCode: (roomCode) => set(() => ({ joinedRoomCode: roomCode })),
  clearJoinedRoomCode: () => set(() => ({ joinedRoomCode: "" })),
}));
