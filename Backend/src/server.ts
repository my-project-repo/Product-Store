import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import { ENV } from "./env.js";
import userRoutes from "./routes/user.route.js";
import productRoutes from "./routes/product.route.js";
import commentRoutes from "./routes/comment.route.js";
const app = express();
const PORT = ENV.PORT;
//middlewares
app.use(express.json());
app.use(cors({ origin: ENV.F_URL, credentials: true }));
app.use(clerkMiddleware());
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/comments", commentRoutes);

// server
app.listen(PORT, () => {
  console.log(`LISTENING AT PORT ${PORT}`);
});
