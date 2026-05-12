import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import { setupSocket } from "./socket";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

setupSocket(io);

const PORT = 3001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});