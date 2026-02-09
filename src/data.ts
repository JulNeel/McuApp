export interface Hero {
  id: number;
  name: string;
  alias: string;
  teamId: number;
  isHuman: boolean;
  hasSuperPower: boolean;
  isFavourite: boolean;
}

export interface Team {
  id: number;
  name: string;
  status: "active" | "disbanded" | "defeated";
  isUnbeaten: boolean;
  operationalScope: "local" | "national" | "global" | "cosmic";
}

export const heroes: Hero[] = [
  { id: 1, name: "Tony Stark", alias: "Iron Man", teamId: 1, isHuman: true, hasSuperPower: false, isFavourite: false },
  {
    id: 2,
    name: "Steve Rogers",
    alias: "Captain America",
    teamId: 1,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  { id: 3, name: "Thor Odinson", alias: "Thor", teamId: 1, isHuman: false, hasSuperPower: true, isFavourite: false },
  { id: 4, name: "Bruce Banner", alias: "Hulk", teamId: 1, isHuman: true, hasSuperPower: true, isFavourite: false },
  {
    id: 5,
    name: "Natasha Romanoff",
    alias: "Black Widow",
    teamId: 1,
    isHuman: true,
    hasSuperPower: false,
    isFavourite: false,
  },
  { id: 6, name: "Clint Barton", alias: "Hawkeye", teamId: 1, isHuman: true, hasSuperPower: false, isFavourite: false },
  {
    id: 7,
    name: "Peter Quill",
    alias: "Star-Lord",
    teamId: 2,
    isHuman: false,
    hasSuperPower: true,
    isFavourite: false,
  },
  { id: 8, name: "Gamora", alias: "Gamora", teamId: 2, isHuman: false, hasSuperPower: true, isFavourite: false },
  {
    id: 9,
    name: "Rocket",
    alias: "Rocket Raccoon",
    teamId: 2,
    isHuman: false,
    hasSuperPower: false,
    isFavourite: false,
  },
  { id: 10, name: "Groot", alias: "Groot", teamId: 2, isHuman: false, hasSuperPower: true, isFavourite: false },
  {
    id: 11,
    name: "Drax",
    alias: "Drax the Destroyer",
    teamId: 2,
    isHuman: false,
    hasSuperPower: true,
    isFavourite: false,
  },
  {
    id: 12,
    name: "Wanda Maximoff",
    alias: "Scarlet Witch",
    teamId: 1,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  { id: 13, name: "Vision", alias: "Vision", teamId: 1, isHuman: false, hasSuperPower: true, isFavourite: false },
  {
    id: 14,
    name: "Peter Parker",
    alias: "Spider-Man",
    teamId: 1,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  {
    id: 15,
    name: "T'Challa",
    alias: "Black Panther",
    teamId: 3,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  {
    id: 16,
    name: "Stephen Strange",
    alias: "Doctor Strange",
    teamId: 4,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  { id: 17, name: "Nebula", alias: "Nebula", teamId: 2, isHuman: false, hasSuperPower: true, isFavourite: false },
  { id: 18, name: "Mantis", alias: "Mantis", teamId: 2, isHuman: false, hasSuperPower: true, isFavourite: false },
  { id: 19, name: "Nick Fury", alias: "Nick Fury", teamId: 5, isHuman: true, hasSuperPower: false, isFavourite: false },
  {
    id: 20,
    name: "Phil Coulson",
    alias: "Agent Coulson",
    teamId: 5,
    isHuman: true,
    hasSuperPower: false,
    isFavourite: false,
  },
  {
    id: 21,
    name: "Maria Hill",
    alias: "Agent Hill",
    teamId: 5,
    isHuman: true,
    hasSuperPower: false,
    isFavourite: false,
  },
  {
    id: 22,
    name: "Matt Murdock",
    alias: "Daredevil",
    teamId: 6,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  {
    id: 23,
    name: "Jessica Jones",
    alias: "Jessica Jones",
    teamId: 6,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  { id: 24, name: "Luke Cage", alias: "Luke Cage", teamId: 6, isHuman: true, hasSuperPower: true, isFavourite: false },
  { id: 25, name: "Danny Rand", alias: "Iron Fist", teamId: 6, isHuman: true, hasSuperPower: true, isFavourite: false },
  { id: 26, name: "Wong", alias: "Wong", teamId: 4, isHuman: true, hasSuperPower: true, isFavourite: false },
  {
    id: 27,
    name: "Reed Richards",
    alias: "Mr. Fantastic",
    teamId: 7,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  {
    id: 28,
    name: "Sue Storm",
    alias: "Invisible Woman",
    teamId: 7,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  {
    id: 29,
    name: "Johnny Storm",
    alias: "Human Torch",
    teamId: 7,
    isHuman: true,
    hasSuperPower: true,
    isFavourite: false,
  },
  { id: 30, name: "Ben Grimm", alias: "The Thing", teamId: 7, isHuman: true, hasSuperPower: true, isFavourite: false },
];

export const teams: Team[] = [
  { id: 1, name: "Avengers", status: "active", isUnbeaten: false, operationalScope: "global" },
  { id: 2, name: "Guardians of the Galaxy", status: "active", isUnbeaten: false, operationalScope: "cosmic" },
  { id: 3, name: "Wakanda", status: "active", isUnbeaten: true, operationalScope: "national" },
  { id: 4, name: "Masters of the Mystic Arts", status: "active", isUnbeaten: true, operationalScope: "global" },
  { id: 5, name: "S.H.I.E.L.D.", status: "disbanded", isUnbeaten: false, operationalScope: "global" },
  { id: 6, name: "Defenders", status: "disbanded", isUnbeaten: true, operationalScope: "local" },
  { id: 7, name: "Fantastic Four", status: "active", isUnbeaten: true, operationalScope: "global" },
  { id: 8, name: "Original Avengers", status: "disbanded", isUnbeaten: false, operationalScope: "global" },
];
