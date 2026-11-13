import { Router } from "express";
import { getRoomDetails } from "../controllers/roomController.ts";

export const roomRoutes: Router = Router();

roomRoutes.get("/:roomCode", getRoomDetails);
