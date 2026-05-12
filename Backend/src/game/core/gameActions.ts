import { Room } from "../../types";

import { calculateResources } from "./resourceSystem";

export const drawCard = (
  room: Room,
  playerId: string
) => {
  const player = room.players.find(
    (p) => p.id === playerId
  );

  if (!player) return;

  if (player.actionPoints <= 0) return;

  if (player.drawCount >= 3) return;

  if (player.hand.length >= 7) return;

  const card = room.deck.shift();

  if (!card) return;

  player.hand.push(card);

  player.actionPoints -= 1;

  player.drawCount += 1;
};

export const playCard = (
  room: Room,
  playerId: string,
  cardId: string
) => {
  const player = room.players.find(
    (p) => p.id === playerId
  );

  if (!player) return;

  if (player.actionPoints <= 0) return;

  if (player.playCount >= 3) return;

  const cardIndex =
    player.hand.findIndex(
      (card) => card.id === cardId
    );

  if (cardIndex === -1) return;

  const card =
    player.hand[cardIndex];

  player.hand.splice(cardIndex, 1);

  if (card.type === "property") {
    player.board.push(card);

    calculateResources(player);
  } else {
    room.discardPile.push(card);
  }

  player.actionPoints -= 1;

  player.playCount += 1;
};