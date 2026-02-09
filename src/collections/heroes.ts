import {
  createCollection,
  localOnlyCollectionOptions,
} from "@tanstack/db";
import { heroes, type Hero } from "../data";

export const heroesCollection = createCollection<Hero, number>(
  localOnlyCollectionOptions({
    id: "heroes",
    getKey: (hero) => hero.id,
    initialData: heroes,
  })
);
