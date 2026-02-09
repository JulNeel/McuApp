import { eq, and } from "@tanstack/db";
import { useLiveQuery } from "@tanstack/react-db";
import { heroesCollection, teamsCollection } from "../collections";
import type { Team } from "../data";

type TeamStatus = Team["status"];
type BooleanFilter = true | false | null;

export interface HeroFilters {
  selectedTeamId: number | null;
  selectedStatus: TeamStatus | null;
  filterHuman: BooleanFilter;
  filterSuperPower: BooleanFilter;
  filterFavourite: BooleanFilter;
}

export function useFilteredHeroes(filters: HeroFilters) {
  const { selectedTeamId, selectedStatus, filterHuman, filterSuperPower, filterFavourite } = filters;

  return useLiveQuery(
    (q) => {
      const base = q
        .from({ h: heroesCollection })
        .join({ t: teamsCollection }, ({ h, t }) => eq(h.teamId, t.id))
        .select(({ h, t }) => ({
          id: h.id,
          name: h.name,
          alias: h.alias,
          teamId: h.teamId,
          isHuman: h.isHuman,
          hasSuperPower: h.hasSuperPower,
          isFavourite: h.isFavourite,
          teamName: t!.name,
        }));

      const hasFilters =
        selectedTeamId !== null ||
        selectedStatus !== null ||
        filterHuman !== null ||
        filterSuperPower !== null ||
        filterFavourite !== null;

      if (!hasFilters) return base;

      return base.where(({ h, t }) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const conds: any[] = [];
        if (selectedTeamId !== null) conds.push(eq(h.teamId, selectedTeamId));
        if (selectedStatus !== null) conds.push(eq(t!.status, selectedStatus));
        if (filterHuman !== null) conds.push(eq(h.isHuman, filterHuman));
        if (filterSuperPower !== null) conds.push(eq(h.hasSuperPower, filterSuperPower));
        if (filterFavourite !== null) conds.push(eq(h.isFavourite, filterFavourite));

        if (conds.length === 1) return conds[0];
        return and(conds[0], conds[1], ...conds.slice(2));
      });
    },
    [selectedTeamId, selectedStatus, filterHuman, filterSuperPower, filterFavourite],
  );
}
