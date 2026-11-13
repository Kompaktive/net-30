import * as roomManager from "../services/roomManager.ts";
import type { Request, Response } from "express";

type RequestParams = {
  roomCode: string;
};

export const getRoomDetails = (req: Request<RequestParams>, res: Response) => {
  const { roomCode } = req.params;
  const room = roomManager.getRoomDetails(roomCode);

  if (!room) return res.status(404).json({ error: "Room not found" });
  return res.status(200).json(room);
};
