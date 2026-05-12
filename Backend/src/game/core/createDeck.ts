import {
  propertyCards,
  actionCards,
  reactionCards,
} from "../data/cards";

const generateUniqueId = () => {
  return Math.random()
    .toString(36)
    .substring(2, 9);
};

export const createDeck = () => {
  const baseDeck = [
    ...propertyCards,
    ...propertyCards,
    ...propertyCards,

    ...actionCards,
    ...actionCards,

    ...reactionCards,
    ...reactionCards,
  ];

  const deck = baseDeck.map((card) => ({
    ...card,

    id: generateUniqueId(),
  }));

  return deck.sort(
    () => Math.random() - 0.5
  );
};