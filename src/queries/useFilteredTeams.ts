import { eq } from "@tanstack/db";
import { useLiveQuery } from "@tanstack/react-db";
import { teamsCollection } from "../collections";
import type { Team } from "../data";

type TeamStatus = Team["status"];

export function useFilteredTeams(selectedStatus: TeamStatus | null) {
  return useLiveQuery(
    (q) => {
      const query = q.from({ t: teamsCollection });
      if (selectedStatus !== null) {
        return query.where(({ t }) => eq(t.status, selectedStatus));
      }
      return query;
    },
    [selectedStatus],
  );
}
