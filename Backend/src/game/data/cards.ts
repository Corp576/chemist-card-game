import { Card, CharacterCard } from "../../types";

export const propertyCards: Card[] = [
  {
    id: "p1",
    name: "Market",
    type: "property",
    synergy: "trade",
    resource: 2,
    description: "Trade income",
  },

  {
    id: "p2",
    name: "Harbor",
    type: "property",
    synergy: "maritime",
    resource: 2,
    description: "Sea dominance",
  },

  {
    id: "p3",
    name: "Temple",
    type: "property",
    synergy: "religious",
    resource: 1,
    description: "Religious influence",
  },

  {
    id: "p4",
    name: "Fortress",
    type: "property",
    synergy: "military",
    resource: 3,
    description: "Military strength",
  },

  {
    id: "p5",
    name: "Embassy",
    type: "property",
    synergy: "diplomatic",
    resource: 2,
    description: "Diplomatic power",
  },
];

export const actionCards: Card[] = [
  {
    id: "a1",
    name: "Golden Age",
    type: "action",
    description: "Boost resource",
  },

  {
    id: "a2",
    name: "Expansion",
    type: "action",
    description: "Strategic growth",
  },
];

export const reactionCards: Card[] = [
  {
    id: "r1",
    name: "Sabotage",
    type: "reaction",
    description: "Disrupt enemy",
  },

  {
    id: "r2",
    name: "Rebellion",
    type: "reaction",
    description: "Unexpected chaos",
  },
];

export const characters: CharacterCard[] = [
  {
    id: "c1",
    name: "Gajah Mada",
    ability: "+1 military resource",
    history: "Majapahit Patih",
  },

  {
    id: "c2",
    name: "Hayam Wuruk",
    ability: "+1 trade resource",
    history: "Majapahit King",
  },
];