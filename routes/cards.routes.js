import express from "express";
import { createCardController } from "../controllers/createCard.controller.js";

const router = express.Router();

router.post("/", createCardController);

export default router;
