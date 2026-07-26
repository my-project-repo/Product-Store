import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { ENV } from "../env.js";

const sql = neon(ENV.DATABASE_URL!);
export const db = drizzle({ client: sql });
