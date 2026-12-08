
import { Router } from "express";
import { getProfile, updateProfile } from "./profile.controller.js";
import { verifyToken } from "../../middleware/verifyToken.js";

const router = Router();

router.get("/", verifyToken, getProfile);

router.patch("/", verifyToken, updateProfile)

export default router;
