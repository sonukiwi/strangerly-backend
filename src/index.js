import express from "express";
import http from "http";
import { initSocket } from "./configs/socket.config.js";

const app = express();
const server = http.createServer(app);

// initialize socket
initSocket(server);

const PORT = process.env.SERVER_PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
