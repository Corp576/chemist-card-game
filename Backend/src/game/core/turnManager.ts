import { Room } from "../../types";

import { calculateResources } from "./resourceSystem";

export const startPlayerTurn = (
  room: Room,
  playerIndex: number
) => {
  room.players.forEach((player) => {
    player.actionPoints = 0;
  });

  const player =
    room.players[playerIndex];

  if (!player) return;

  player.actionPoints = 3;

  player.drawCount = 0;

  player.playCount = 0;
};

export const nextTurn = (room: Room) => {
  if (room.players.length === 0)
    return;

  let nextIndex =
    room.currentTurn;

  do {
    nextIndex =
      (nextIndex + 1) %
      room.players.length;
  } while (
    !room.players[nextIndex]
      .alive
  );

  room.currentTurn = nextIndex;

  room.totalTurns += 1;

  room.players.forEach((player) => {
    calculateResources(player);
  });

  if (room.totalTurns % 4 === 0) {
    applyTribute(room);
  }

  checkWinner(room);

  startPlayerTurn(
    room,
    room.currentTurn
  );

  console.log(
    "TURN:",
    room.players[
      room.currentTurn
    ]?.id
  );
};

const applyTribute = (
  room: Room
) => {
  room.players.forEach((player) => {
    if (!player.alive) return;

    if (
      player.totalResource <
      room.tributeAmount
    ) {
      player.alive = false;

      console.log(
        "ELIMINATED:",
        player.id
      );
    }
  });
};

const checkWinner = (
  room: Room
) => {
  const alivePlayers =
    room.players.filter(
      (p) => p.alive
    );

  if (alivePlayers.length === 1) {
    room.winner =
      alivePlayers[0].id;

    console.log(
      "WINNER:",
      room.winner
    );
  }
};