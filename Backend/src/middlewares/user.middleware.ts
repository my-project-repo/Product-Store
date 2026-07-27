import { getAuth } from "@clerk/express";
import type { RequestHandler } from "express";

const clerkAuthMiddleware: RequestHandler = (req: any, res, next) => {
  const { userId } = getAuth(req);

  if (!userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  req.clerkId = userId;
  next();
};

export { clerkAuthMiddleware };
