import { useState } from "react";
import { heroesCollection } from "./collections";
import { useFilteredTeams, useFilteredHeroes } from "./queries";
import type { Hero, Team } from "./data";

type TeamStatus = Team["status"];

const statuses: { value: TeamStatus; label: string; color: string }[] = [
  { value: "active", label: "Actives", color: "bg-emerald-500" },
  { value: "disbanded", label: "Dissoutes", color: "bg-amber-500" },
  { value: "defeated", label: "Vaincues", color: "bg-red-700" },
];

type BooleanFilter = true | false | null;

function ToggleFilter({
  label,
  value,
  onChange,
  activeLabel,
  inactiveLabel,
}: {
  label: string;
  value: BooleanFilter;
  onChange: (v: BooleanFilter) => void;
  activeLabel: string;
  inactiveLabel: string;
}) {
  const btn = (v: BooleanFilter, text: string) => (
    <button
      onClick={() => onChange(v)}
      className={`px-4 py-2 rounded-lg font-medium transition-all cursor-pointer ${
        value === v
          ? "bg-red-700 text-white shadow-lg shadow-red-900/30"
          : "bg-gray-800 text-gray-300 hover:bg-gray-700"
      }`}>
      {text}
    </button>
  );

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-200 mb-4">{label}</h2>
      <div className="flex flex-wrap gap-2">
        {btn(null, "Tous")}
        {btn(true, activeLabel)}
        {btn(false, inactiveLabel)}
      </div>
    </div>
  );
}

function StatusFilter({
  selectedStatus,
  onSelectStatus,
}: {
  selectedStatus: TeamStatus | null;
  onSelectStatus: (status: TeamStatus | null) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectStatus(null)}
        className={`px-4 py-2 rounded-lg font-medium transition-all cursor-pointer ${
          selectedStatus === null
            ? "bg-red-700 text-white shadow-lg shadow-red-900/30"
            : "bg-gray-800 text-gray-300 hover:bg-gray-700"
        }`}>
        Tous les statuts
      </button>
      {statuses.map((s) => (
        <button
          key={s.value}
          onClick={() => onSelectStatus(s.value)}
          className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 cursor-pointer ${
            selectedStatus === s.value
              ? "bg-red-700 text-white shadow-lg shadow-red-900/30"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}>
          <span className={`w-2 h-2 rounded-full ${s.color}`} />
          {s.label}
        </button>
      ))}
    </div>
  );
}

function TeamSelector({
  teams,
  selectedTeamId,
  onSelectTeam,
}: {
  teams: Team[];
  selectedTeamId: number | null;
  onSelectTeam: (teamId: number | null) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectTeam(null)}
        className={`px-4 py-2 rounded-lg font-medium transition-all cursor-pointer ${
          selectedTeamId === null
            ? "bg-red-700 text-white shadow-lg shadow-red-900/30"
            : "bg-gray-800 text-gray-300 hover:bg-gray-700"
        }`}>
        Toutes les équipes
      </button>
      {teams.map((team) => (
        <button
          key={team.id}
          onClick={() => onSelectTeam(team.id)}
          className={`px-4 py-2 rounded-lg font-medium transition-all cursor-pointer ${
            selectedTeamId === team.id
              ? "bg-red-700 text-white shadow-lg shadow-red-900/30"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}>
          {team.name}
        </button>
      ))}
    </div>
  );
}

function HeroCard({
  hero,
  teamName,
  onToggleFavourite,
}: {
  hero: Hero;
  teamName?: string;
  onToggleFavourite: (id: number) => void;
}) {
  return (
    <div className="bg-gray-800 rounded-xl shadow-md p-4 hover:shadow-red-900/20 hover:shadow-lg transition-shadow border border-gray-700">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-white">{hero.alias}</h3>
          <p className="text-sm text-gray-400">{hero.name}</p>
        </div>
        <div className="flex items-center gap-2">
          {teamName && (
            <span className="text-xs bg-gray-900 text-gray-400 px-2 py-1 rounded-full border border-gray-700">
              {teamName}
            </span>
          )}
          <button
            onClick={() => onToggleFavourite(hero.id)}
            className="text-xl cursor-pointer transition-transform hover:scale-125"
            title={hero.isFavourite ? "Retirer des favoris" : "Ajouter aux favoris"}>
            {hero.isFavourite ? (
              <span className="text-red-500">&#9829;</span>
            ) : (
              <span className="text-gray-600 hover:text-red-400">&#9825;</span>
            )}
          </button>
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <span
          className={`text-xs px-2 py-1 rounded-full border ${
            hero.isHuman
              ? "border-blue-700 text-blue-400 bg-blue-950"
              : "border-purple-700 text-purple-400 bg-purple-950"
          }`}>
          {hero.isHuman ? "Humain" : "Non-humain"}
        </span>
        <span
          className={`text-xs px-2 py-1 rounded-full border ${
            hero.hasSuperPower
              ? "border-amber-700 text-amber-400 bg-amber-950"
              : "border-gray-600 text-gray-400 bg-gray-900"
          }`}>
          {hero.hasSuperPower ? "Super-pouvoir" : "Sans pouvoir"}
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<TeamStatus | null>(null);
  const [filterHuman, setFilterHuman] = useState<BooleanFilter>(null);
  const [filterSuperPower, setFilterSuperPower] = useState<BooleanFilter>(null);
  const [filterFavourite, setFilterFavourite] = useState<BooleanFilter>(null);

  const { data: filteredTeams } = useFilteredTeams(selectedStatus);

  const { data: heroes } = useFilteredHeroes({
    selectedTeamId,
    selectedStatus,
    filterHuman,
    filterSuperPower,
    filterFavourite,
  });

  const teamsMap = new Map((filteredTeams ?? []).map((team) => [team.id, team]));

  const selectedTeam = selectedTeamId ? teamsMap.get(selectedTeamId) : null;

  const heroList = heroes ?? [];

  const title = selectedTeam
    ? selectedTeam.name
    : selectedStatus
      ? (statuses.find((s) => s.value === selectedStatus)?.label ?? "Héros")
      : "Tous les héros";

  function handleToggleFavourite(id: number) {
    const current = heroesCollection.get(id);
    if (!current) return;
    heroesCollection.update(id, (draft) => {
      draft.isFavourite = !current.isFavourite;
    });
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="bg-linear-to-r from-red-900 via-red-800 to-gray-900 text-white py-8 px-4 shadow-lg shadow-red-950/50 border-b border-red-800/40">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold tracking-tight">Marvel Cinematic Universe</h1>
          <p className="mt-2 text-red-200/70">Explorez les héros par équipe</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-200 mb-4">Statut de l'équipe</h2>
          <StatusFilter
            selectedStatus={selectedStatus}
            onSelectStatus={(status) => {
              setSelectedStatus(status);
              setSelectedTeamId(null);
            }}
          />
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-200 mb-4">Équipe</h2>
          <TeamSelector teams={filteredTeams ?? []} selectedTeamId={selectedTeamId} onSelectTeam={setSelectedTeamId} />
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <section>
            <ToggleFilter
              label="Nature"
              value={filterHuman}
              onChange={setFilterHuman}
              activeLabel="Humain"
              inactiveLabel="Non-humain"
            />
          </section>
          <section>
            <ToggleFilter
              label="Super-pouvoir"
              value={filterSuperPower}
              onChange={setFilterSuperPower}
              activeLabel="Avec pouvoir"
              inactiveLabel="Sans pouvoir"
            />
          </section>
          <section>
            <ToggleFilter
              label="Favoris"
              value={filterFavourite}
              onChange={setFilterFavourite}
              activeLabel="Favoris"
              inactiveLabel="Non favoris"
            />
          </section>
        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-200">{title}</h2>
            <span className="text-sm text-gray-500">{heroList.length} héros</span>
          </div>
          {heroList.length === 0 ? (
            <div className="text-center py-12 text-gray-500">Aucun héros trouvé</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {heroList.map((hero) => (
                <HeroCard
                  key={hero.id}
                  hero={hero}
                  teamName={hero.teamName}
                  onToggleFavourite={handleToggleFavourite}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="text-center py-6 text-gray-600 text-sm border-t border-gray-800">
        Données MCU avec TanStack DB + Tailwind CSS
      </footer>
    </div>
  );
}
