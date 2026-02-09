import {
  createCollection,
  localOnlyCollectionOptions,
} from "@tanstack/db";
import { teams, type Team } from "../data";

export const teamsCollection = createCollection<Team, number>(
  localOnlyCollectionOptions({
    id: "teams",
    getKey: (team) => team.id,
    initialData: teams,
  })
);
