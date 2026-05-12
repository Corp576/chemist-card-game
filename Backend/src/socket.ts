import { Server, Socket } from "socket.io";

import { Room } from "./types";

import {
  createGame,
  createPlayer,
} from "./game/core/createGame";

import {
  drawCard,
  playCard,
} from "./game/core/gameActions";

import { 
  nextTurn,
  startPlayerTurn,
 } from "./game/core/turnManager";

const rooms: Record<string, Room> = {};

export const setupSocket = (io: Server) => {
  io.on("connection", (socket: Socket) => {
    console.log("CONNECTED:", socket.id);

    socket.on("create_room", (roomId: string) => {
      console.log("CREATE ROOM:", roomId);

      if (!rooms[roomId]) {
        rooms[roomId] = createGame(roomId);
      }

      socket.emit("room_created", rooms[roomId]);
    });

    socket.on("join_room", (roomId: string) => {
      console.log("JOIN ROOM:", roomId);

      const room = rooms[roomId];

      if (!room) {
        console.log("ROOM NOT FOUND");
        return;
      }

      socket.join(roomId);

      const existingPlayer = room.players.find(
        (player) => player.id === socket.id
      );

      if (!existingPlayer) {
        room.players.push(
          createPlayer(socket.id)
        );
      }

      console.log(
        "PLAYERS:",
        room.players.map((p) => p.id)
      );

      io.to(roomId).emit(
        "room_update",
        structuredClone(room)
      );
    });

    socket.on("start_game", (roomId: string) => {
      console.log("START GAME");

      const room = rooms[roomId];

      if (!room) return;

      room.started = true;

      room.currentTurn = 0;

      room.players.forEach((player) => {
        player.hand = [];

        for (let i = 0; i < 5; i++) {
          const card = room.deck.shift();

          if (card) {
            player.hand.push(card);
          }
        }

        player.drawCount = 0;
        player.playCount = 0;
        player.alive = true;
        player.totalResource = 0;
      });

      if (room.players[0]) {
        room.currentTurn = 0;

        startPlayerTurn(room, 0);
      }

      io.to(roomId).emit(
        "room_update",
        structuredClone(room)
      );
    });

    socket.on("draw_card", (roomId: string) => {
      const room = rooms[roomId];

      if (!room) return;

      if (!room.started) return;

      const currentPlayer =
        room.players[room.currentTurn];

      console.log(
        "CURRENT TURN:",
        currentPlayer?.id
      );

      console.log(
        "TRYING PLAYER:",
        socket.id
      );

      if (!currentPlayer) return;

      if (currentPlayer.id !== socket.id) {
        console.log("NOT YOUR TURN");
        return;
      }

      drawCard(room, socket.id);

      io.to(roomId).emit(
        "room_update",
        structuredClone(room)
      );
    });

    socket.on("end_turn", (roomId: string) => {
      console.log("END TURN");

      const room = rooms[roomId];

      if (!room) return;

      if (!room.started) return;

      const currentPlayer =
        room.players[room.currentTurn];

      if (!currentPlayer) return;

      if (currentPlayer.id !== socket.id) {
        console.log("NOT YOUR TURN");
        return;
      }

      nextTurn(room);

      console.log(
        "NEW TURN:",
        room.players[room.currentTurn]?.id
      );

      io.to(roomId).emit(
        "room_update",
        structuredClone(room)
      );
    });

    socket.on(
      "play_card",
      ({
        roomId,
        cardId,
      }: {
        roomId: string;
        cardId: string;
      }) => {
        const room = rooms[roomId];

        if (!room) return;

        if (!room.started) return;

        const currentPlayer =
          room.players[room.currentTurn];

        if (!currentPlayer) return;

        if (currentPlayer.id !== socket.id) {
          console.log("NOT YOUR TURN");
          return;
        }

        playCard(room, socket.id, cardId);

        io.to(roomId).emit(
          "room_update",
          structuredClone(room)
        );
      }
    );

    socket.on("disconnect", () => {
      console.log("DISCONNECT:", socket.id);

      for (const roomId in rooms) {
        rooms[roomId].players =
          rooms[roomId].players.filter(
            (p) => p.id !== socket.id
          );

        io.to(roomId).emit(
          "room_update",
          structuredClone(rooms[roomId])
        );
      }
    });
  });
};