// I use moduler monolith architecture for this project.
import express from "express";
import router from "./routes/classify.routes.js";
import cors from "cors";
import { errorHandler } from "./middlewares/error.middleware.js";
import morgan from "morgan";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// morgan logger
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "UP" });
});

// project routes
app.use("/api/v1", router);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
  });
});

app.use(errorHandler);

export default app;
