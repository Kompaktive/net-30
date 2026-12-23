"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { socket } from "@/socket";
import { RoomOverview } from "@/types/Room";
import Button from "../atoms/Button";
import { useRoomActions } from "@/hooks/useRoomActions";
import TextField from "../atoms/TextField";

export const RoomBrowser = () => {
  const { createRoom, joinRoom } = useRoomActions();
  const [rooms, setRooms] = useState<RoomOverview[]>([]);
  const roomCodeInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // I've thought to use onRoomsUpdated to keep the code DRY.
    // after long research-backed with AI, it said it's better to not use same function
    // to socket.emit() and socket.on() to avoid potential Memory Leaks and Stale References (? need prove).
    // socket.emit() ack callback is like 'fire and forget', so it doesn't need named function,
    // especially it become potentially dangerous if the function is used with socket.on() listener.
    socket.emit("getPublicWaitingRooms", (rooms: RoomOverview[]) =>
      setRooms(rooms),
    );

    const onRoomsUpdated = (rooms: RoomOverview[]) => {
      console.log("onRoomsUpdated", rooms);
      setRooms(rooms);
    };

    socket.on("roomsUpdated", onRoomsUpdated);

    return () => {
      socket.off("roomsUpdated", onRoomsUpdated);
    };
  }, []);

  return (
    <>
      <div className="flex w-full justify-end">
        <Button onClick={() => createRoom()}>+ Create private room</Button>
      </div>

      <div className="mt-4 flex items-center gap-x-4">
        <span className="text-muted mb-2 w-full tracking-wider uppercase">
          Join by code:
        </span>
        <TextField
          ref={roomCodeInputRef}
          className="w-full"
          placeholder="e.g. g7hYWb"
          maxLength={6}
        />
        <Button
          // disabled={isJoining}
          className="flex-1/2 py-2"
          variant="outlined"
          onClick={() => {
            // const t = joinRoom(roomCodeInputRef.current?.value);

            // console.log("t", t);
            console.log(roomCodeInputRef.current?.value);
          }}
        >
          Join
        </Button>

        <span
          className={`${true ? "block" : "hidden"} text-14 text-danger absolute -bottom-6 mt-0.5 w-full`}
        >
          Room doesn't exist or has expired.
        </span>
      </div>

      <section className="grid w-full grid-cols-[repeat(3,1fr)_max-content] items-center gap-x-4 gap-y-8 rounded-xl bg-black/80 p-4 pb-8 text-white">
        <div role="columnheader">Host</div>
        <div role="columnheader">Rules</div>
        <div role="columnheader">Players</div>
        <div />

        {rooms.map((room) => (
          <Fragment key={room.code}>
            <div className="relative">
              <span className="block">{room.hostNickname}</span>
              <span className="absolute block text-xs">{room.code}</span>
            </div>
            <div>TODO: room.rules.map</div>
            <div>{`${room.playerCount}/${room.maxPlayers}`}</div>
            <div className="bg-amber-200 px-4">
              <Button className="px-2" onClick={() => joinRoom(room.code)}>
                Join
              </Button>
            </div>
          </Fragment>
        ))}
      </section>
    </>
  );
};
