import { Room } from "../../types";

import { createDeck } from "./createDeck";

import { characters } from "../data/cards";

export const createGame = (
  roomId: string
): Room => {
  return {
    id: roomId,

    players: [],

    deck: createDeck(),

    discardPile: [],

    tributeAmount: 3,

    currentTurn: 0,

    started: false,

    totalTurns: 0,

    winner: null,
  };
};

export const createPlayer = (
  socketId: string
) => {
  return {
    id: socketId,

    hand: [],

    board: [],

    character:
      characters[
        Math.floor(
          Math.random() *
            characters.length
        )
      ],

    actionPoints: 3,

    drawCount: 0,

    playCount: 0,

    alive: true,

    totalResource: 0,
  };
};