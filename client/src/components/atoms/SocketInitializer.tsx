"use client";

import { useEffect } from "react";
import { socket } from "@/socket";

export const SocketInitializer = () => {
  useEffect(() => {
    if (!socket.connected) socket.connect();

    return () => {
      socket.disconnect();
    };
  }, []);

  return null;
};
