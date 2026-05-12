import { Player } from "../../types";

export const calculateResources = (
  player: Player
) => {
  let total = 0;

  const synergyCount: Record<
    string,
    number
  > = {};

  player.board.forEach((card) => {
    total += card.resource || 0;

    if (card.synergy) {
      synergyCount[card.synergy] =
        (synergyCount[card.synergy] || 0) +
        1;
    }
  });

  Object.values(synergyCount).forEach(
    (count) => {
      if (count >= 2) {
        total += count;
      }
    }
  );

  if (
    player.character.name ===
    "Gajah Mada"
  ) {
    total += synergyCount["military"] || 0;
  }

  if (
    player.character.name ===
    "Hayam Wuruk"
  ) {
    total += synergyCount["trade"] || 0;
  }

  player.totalResource = total;
};