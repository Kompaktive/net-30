import { create } from "zustand";

export type User = {
  id: string;
  name: string;
};

type UserState = User & { setUser: (id: string, name: string) => void };

export const useUserStore = create<UserState>((set) => ({
  id: "",
  name: "",
  setUser: (id, name) => set({ id, name }),
}));
