import express from "express";
import { dobrarNumero } from "../controllers/dobrarController.js";

const router = express.Router();

router.get("/:numero", dobrarNumero);

export default router;
