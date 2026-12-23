"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useJoinedRoomStore } from "@/stores/useJoinedRoomStore";
import { useRoomActions } from "@/hooks/useRoomActions";

const ROOM_PATH_REGEX = /^\/rooms\/([^/]+)$/;

export const LeaveRoomGuard = () => {
  const pathname = usePathname();
  const { leaveRoom } = useRoomActions();
  const { joinedRoomCode } = useJoinedRoomStore();

  useEffect(() => {
    if (!joinedRoomCode) return;

    console.log("[LeaveRoomGuard]", pathname);
    const nextRoomCode = pathname.match(ROOM_PATH_REGEX)?.[1] ?? "";
    console.log("[LeaveRoomGuard]", nextRoomCode);

    if (nextRoomCode === joinedRoomCode) return;

    console.log("[LeaveRoomGuard] emit leave room on code:", joinedRoomCode);
    leaveRoom();
  }, [pathname]);

  return null;
};
