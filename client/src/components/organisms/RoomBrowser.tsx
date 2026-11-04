"use client";

import { useEffect, useState } from "react";
import { socket } from "@/socket";
import { Room } from "@/types/Room";

export const RoomBrowser = () => {
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    const onRoomsChanged = (room: Room[]) => {
      setRooms(room);
    };

    socket.emit("getAllRooms", onRoomsChanged);
    socket.on("roomsChanged", onRoomsChanged);

    return () => {
      socket.off("roomsChanged", onRoomsChanged);
    };
  }, []);

  return (
    <section className="rounded-xl bg-black/80 p-4 text-white">
      {rooms.map((room, i: number) => (
        <div key={room.id} className="flex">
          <div>{room.id}</div>
        </div>
      ))}
    </section>
  );
};
