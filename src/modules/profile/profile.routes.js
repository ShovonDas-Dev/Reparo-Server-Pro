
import { Router } from "express";
import { getProfile } from "./profile.controller.js";
import { verifyToken } from "../../middleware/verifyToken.js";

const router = Router();

router.get("/", verifyToken, getProfile);

export default router;
