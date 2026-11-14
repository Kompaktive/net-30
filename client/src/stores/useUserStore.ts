import { create } from "zustand";

export type User = {
  id: string;
  nickname: string;
};

type UserState = {
  user: User;
  setUser: (user: User) => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: { id: "", nickname: "" },
  setUser: (user) => set(() => ({ user })),
}));
