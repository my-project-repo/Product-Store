import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import { ENV } from "./env.js";
const app = express();
const PORT = ENV.PORT;
//middlewares
app.use(express.json());
app.use(cors({ origin: ENV.F_URL }));
app.use(clerkMiddleware());
app.use(express.urlencoded({ extended: true }));

// routes 


// server
app.listen(PORT, () => {
  console.log(`LISTENING AT PORT ${PORT}`);
});
