
import express from "express";
import cors from "cors";
import profileRoutes from "./modules/profile/profile.routes.js";

const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());

// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Reparo Backend API is running!",
  });
});

app.use("/profile", profileRoutes);

export default app;
