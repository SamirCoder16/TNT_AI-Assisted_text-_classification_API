// I use moduler monolith architecture for this project.
import express from "express";
import router from "./routes/classify.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "UP" });
});

// project routes
app.use("/api/v1/classify", router);

export default app;
