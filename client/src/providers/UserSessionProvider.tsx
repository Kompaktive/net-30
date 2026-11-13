"use client";

import { PropsWithChildren, useEffect } from "react";
import { socket } from "@/socket";
import { User, useUserStore } from "@/stores/useUserStore";

export const UserSessionProvider = ({ children }: PropsWithChildren) => {
  const { setUser } = useUserStore();

  useEffect(() => {
    // ======== 1. initialize user ========
    const rawUserData = localStorage.getItem("richesrun-player-store");

    let userId: string = ""; // unique identifier for reconnection to socket
    let username: string = "";

    if (rawUserData) {
      try {
        const parsed = JSON.parse(rawUserData) as User;
        userId = parsed.id;
        username = parsed.name ?? "";
      } catch (e) {
        console.warn("User data is corrupted. Generating new ID.");
      }
    }

    if (!userId) {
      userId = crypto.randomUUID();
      const user: User = {
        id: userId,
        name: username,
      };
      localStorage.setItem("richesrun-player-store", JSON.stringify(user));
    }

    setUser(userId, username);

    // ======== 2. initialize socket connection ========
    if (!socket.connected) socket.connect();

    return () => {
      socket.disconnect();
    };
  }, []);

  return children;
};
