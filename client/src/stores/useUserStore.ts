import { create } from "zustand";

export type User = {
  id: string;
  nickname: string;
};

type UserState = User & { setUser: (id: string, nickname: string) => void };

export const useUserStore = create<UserState>((set) => ({
  id: "",
  nickname: "",
  setUser: (id, nickname) => set({ id, nickname }),
}));
