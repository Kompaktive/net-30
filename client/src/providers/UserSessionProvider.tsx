"use client";

import { PropsWithChildren, useEffect } from "react";
import { socket } from "@/socket";
import { useUserStore } from "@/stores/useUserStore";
import { User } from "@/types/Room";
import { STORAGE_KEYS } from "@/constants/storage";

export const UserSessionProvider = ({ children }: PropsWithChildren) => {
  const { setUser } = useUserStore();

  useEffect(() => {
    // ======== 1. initialize user ========
    const rawUserData = localStorage.getItem(STORAGE_KEYS.USER_STORE);

    let userId: string = ""; // unique identifier for reconnection to socket
    let userNickname: string = "";

    if (rawUserData) {
      try {
        const parsed = JSON.parse(rawUserData) as User;
        userId = parsed.id;
        userNickname = parsed.nickname.trim() ?? "";
      } catch (e) {
        console.warn("User data is corrupted. Generating new ID.");
      }
    }

    if (!userId) {
      userId = crypto.randomUUID();
      const user: User = {
        id: userId,
        nickname: userNickname,
      };
      localStorage.setItem(STORAGE_KEYS.USER_STORE, JSON.stringify(user));
    }

    setUser({
      id: userId,
      nickname: userNickname,
    });

    // ======== 2. initialize socket connection ========
    if (!socket.connected) socket.connect();

    return () => {
      socket.disconnect();
    };
  }, []);

  return children;
};
