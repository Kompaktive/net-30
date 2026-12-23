import { create } from "zustand";
import { User } from "@/types/Room";

type UserState = {
  user: User;
  setUser: (user: User) => void;
  setNickname: (nickname: string) => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: { id: "", nickname: "" },
  setUser: (user) => set(() => ({ user })),
  setNickname: (nickname) =>
    set((state) => ({ user: { ...state.user, nickname } })),
}));
