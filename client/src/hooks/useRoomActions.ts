import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";
import { socket } from "@/socket";
import { generateRandomNickname } from "@/utils/nickname";
import { STORAGE_KEYS } from "@/constants/storage";
import { User } from "@/types/Room";
import { useJoinedRoomStore } from "@/stores/useJoinedRoomStore";

export const useRoomActions = () => {
  const router = useRouter();
  const { user, setUser, setNickname } = useUserStore();
  const { joinedRoomCode, setJoinedRoomCode, clearJoinedRoomCode } =
    useJoinedRoomStore();

  const resolveActiveUser = (): User => {
    // resync user data
    // in case the user localStorage has been manipulated after initialization
    let userId: string = user.id ?? "";
    let nickname: string = user.nickname.trim() ?? "";

    let parsedStoredUser: Partial<User> = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USER_STORE);
      if (raw) parsedStoredUser = JSON.parse(raw) as Partial<User>;
      userId = parsedStoredUser.id ?? "";
      nickname = parsedStoredUser.nickname ?? "";
    } catch (err) {
      console.warn("Failed to parse user store. Generating new user storage.");
    }

    if (!userId) userId = crypto.randomUUID();

    if (!nickname) {
      nickname = generateRandomNickname();
      setNickname(nickname);
    }

    const activeUser: User = { ...user, id: userId, nickname };

    // resolve user data disrepancy between localStorage and zustand
    if (user.id !== userId || user.nickname !== nickname) setUser(activeUser);

    localStorage.setItem(STORAGE_KEYS.USER_STORE, JSON.stringify(activeUser));
    return activeUser;
  };

  const createRoom = () => {
    const user = resolveActiveUser();

    socket.emit(
      "createRoom",
      user,
      (response: { roomCode: string } | { error: string }) => {
        if ("roomCode" in response) {
          setJoinedRoomCode(response.roomCode);
          router.push(`/rooms/${response.roomCode}`);
        } else {
          // TODO: pop up error toast
          console.error(response.error);
        }
      },
    );
  };

  const joinRoom = (roomCode: string) => {
    const user = resolveActiveUser();

    socket.emit(
      "joinRoom",
      { user, roomCode },
      (response: { ok: true } | { error: string }) => {
        if ("ok" in response) {
          setJoinedRoomCode(roomCode);
          router.push(`/rooms/${roomCode}`);
        } else {
          // TODO: replace console.error with pop up error toast
          console.error(response.error);
          router.replace("/rooms");
        }
      },
    );
  };

  const leaveRoom = () => {
    socket.emit("leaveRoom", joinedRoomCode);
    clearJoinedRoomCode();
    router.replace("/rooms");
  };

  // host exclusive
  const kickPlayer = (roomCode: string, targetUserId: string) => {
    socket.emit("kickPlayer", roomCode, targetUserId, (response: unknown) => {
      // the response will be used for toggling the loading state button
    });
  };

  return { createRoom, joinRoom, leaveRoom, kickPlayer };
};
