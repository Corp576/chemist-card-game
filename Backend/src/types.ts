export type CardType =
  | "property"
  | "action"
  | "reaction";

export type SynergyType =
  | "trade"
  | "diplomatic"
  | "military"
  | "maritime"
  | "religious";

export interface Card {
  id: string;

  name: string;

  type: CardType;

  synergy?: SynergyType;

  resource?: number;

  description: string;
}

export interface CharacterCard {
  id: string;

  name: string;

  ability: string;

  history: string;
}

export interface Player {
  id: string;

  hand: Card[];

  board: Card[];

  character: CharacterCard;

  actionPoints: number;

  drawCount: number;

  playCount: number;

  alive: boolean;

  totalResource: number;
}

export interface Room {
  id: string;

  players: Player[];

  deck: Card[];

  discardPile: Card[];

  tributeAmount: number;

  currentTurn: number;

  started: boolean;

  totalTurns: number;

  winner: string | null;
}