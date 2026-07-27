import type { RequestHandler } from "express";
import { upsertUser } from "../db/queries.js";

const syncUser: RequestHandler = async (req: any, res) => {
  try {
    const { email, name, imageUrl } = req.body;
    if (!email || !name || !imageUrl)
      return res.status(400).json({ error: "Data missing" });

    const clerkId = req.clerkId;

    await upsertUser({
      id: clerkId,
      email,
      name,
      imageUrl,
    });
  } catch (error) {
    return res.status(404).json({ error: "Something went wrong" });
  }
};

export { syncUser };
