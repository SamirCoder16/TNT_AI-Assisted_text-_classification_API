import "dotenv/config";
import http from "node:http";
import app from "./app.js";

const server = http.createServer(app);
const PORT = process.env.PORT ?? 4000;

server.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});

// graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server");
});
