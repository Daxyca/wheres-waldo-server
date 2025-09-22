import { Router } from "express";
import * as gameController from "../controllers/gameController.js";

export const gameRouter = Router();

gameRouter.post("/start", gameController.gameStartPost);
gameRouter.post("/answer", gameController.gameAnswerPost);
