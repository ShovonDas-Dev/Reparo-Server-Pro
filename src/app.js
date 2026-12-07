
import express from "express";
import cors from "cors";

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

export default app;
