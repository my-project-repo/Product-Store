import express from "express";
import { syncUser } from "../controllers/user.controller.js";
import { clerkAuthMiddleware } from "../middlewares/user.middleware.js";

//    /api/users
const router = express.Router();
//   /api/users/sync
router.post("/sync", clerkAuthMiddleware, syncUser);

export default router;
