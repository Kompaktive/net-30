"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";
import Button from "../atoms/Button";
import TextField from "../atoms/TextField";
import { STORAGE_KEYS } from "@/constants/storage";
import { FaDice, FaDoorOpen } from "react-icons/fa";

export const MainMenu = () => {
  const router = useRouter();
  const { user, setNickname } = useUserStore();
  const nicknameInputRef = useRef<HTMLInputElement>(null);

  const handleNicknameChanges = () => {
    if (!nicknameInputRef.current) {
      console.error(
        "nicknameInputRef.current is undefined. Aborting handleNicknameChanges",
      );
      return;
    }

    const isNicknameChanged = user.nickname !== nicknameInputRef.current.value;
    if (isNicknameChanged) {
      let newNickname: string = nicknameInputRef.current.value.trim();
      setNickname(newNickname);
      localStorage.setItem(
        STORAGE_KEYS.USER_STORE,
        JSON.stringify({ ...user, nickname: newNickname }),
      );
    }
  };

  return (
    <section className="my-12 flex flex-1 flex-col justify-evenly">
      {/*// TODO: create animated title */}
      <header className="flex flex-col items-center leading-12">
        <h1 className="text-72 font-black">Net-30</h1>
        <h2 className="text-22 text-secondary">
          Multiplayer Dice Buyout Board Game
        </h2>
      </header>

      <div className="space-y-8">
        <label className="block w-full">
          <span className="text-muted mb-0.5 ml-0.5 block tracking-wider">
            Enter Nickname
          </span>
          <TextField
            ref={nicknameInputRef}
            placeholder="Player_1"
            defaultValue={user.nickname}
          />
        </label>

        <ul className="space-y-3">
          <li>
            <Button
              className="justify-start"
              onClick={() => {
                handleNicknameChanges();
                // TODO: search and join random room
              }}
            >
              <FaDice size={24} />
              <span>Join random room</span>
            </Button>
          </li>
          <li>
            <Button
              className="justify-start"
              variant="outlined"
              onClick={() => {
                handleNicknameChanges();
                router.push("/rooms");
              }}
            >
              <FaDoorOpen size={24} />
              Browse all rooms
            </Button>
          </li>
        </ul>
      </div>

      <div className="mt-8 flex flex-col items-center">
        <span className="text-muted mb-2 block tracking-wider uppercase">
          Enter room code (case-insensitive)
        </span>
        <div className="flex w-full justify-center gap-2">
          <TextField className="w-fit" placeholder="e.g. g7hYWb" />
          <Button className="w-fit py-2" variant="outlined">
            Join
          </Button>
        </div>
      </div>
    </section>
  );
};
