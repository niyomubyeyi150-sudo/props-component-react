
import { useState } from "react";
import Panel from "../components/Panel.jsx";
import MemberGrid from "../components/MemberGrid.jsx";
import { team } from "../data/team.js";

export default function TeamDirectory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Calculate team statistics
  const availableCount = team.filter(
    (person) => person.available
  ).length;

  const busyCount = team.length - availableCount;

  // Search and filter members
  const filteredTeam = team.filter((person) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      person.name.toLowerCase().includes(searchText) ||
      person.role.toLowerCase().includes(searchText) ||
      person.city.toLowerCase().includes(searchText) ||
      person.skills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      );

    const matchesFilter =
      filter === "all" ||
      (filter === "available" && person.available) ||
      (filter === "busy" && !person.available);

    return matchesSearch && matchesFilter;
  });

  // Handle selected member
  function handleSelect(person) {
    console.log("Selected team member:", person);
  }

  const filters = [
    { label: "All members", value: "all" },
    { label: "Available", value: "available" },
    { label: "Busy", value: "busy" },
  ];

  return (
    <main className="min-h-screen bg-[#F5F7FA] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Page heading */}
        <header>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#24456B]">
            TeamSpace
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#172B4D] md:text-4xl">
            Meet the team
          </h1>

          <p className="mt-2 max-w-2xl text-slate-600">
            Discover our team members, explore their skills,
            and check their availability.
          </p>
        </header>

        {/* Team statistics */}
        <section className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="Total members"
            value={team.length}
          />

          <StatCard
            title="Available"
            value={availableCount}
          />

          <StatCard
            title="Busy"
            value={busyCount}
          />
        </section>

        {/* Directory */}
        <Panel title="Team directory">
          <div className="mb-6 space-y-5">

            {/* Search */}
            <div>
              <label
                htmlFor="team-search"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Search team members
              </label>

              <input
                id="team-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, role, city or skill..."
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#24456B] focus:ring-2 focus:ring-[#EAF0F7]"
              />
            </div>

            {/* Availability filters */}
            <div>
              <p className="mb-3 text-sm font-medium text-slate-700">
                Filter by availability
              </p>

              <div className="flex flex-wrap gap-2">
                {filters.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setFilter(item.value)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                      filter === item.value
                        ? "bg-[#172B4D] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-[#EAF0F7] hover:text-[#172B4D]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Results information */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-[#172B4D]">
                  {filteredTeam.length}
                </span>{" "}
                of {team.length} members
              </p>

              {(search || filter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setFilter("all");
                  }}
                  className="text-sm font-semibold text-[#24456B] hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Member cards */}
          <MemberGrid
            members={filteredTeam}
            onSelect={handleSelect}
          />
        </Panel>

      </div>
    </main>
  );
}

// Reusable statistics card
function StatCard({ title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <p className="text-sm font-medium text-slate-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold text-[#172B4D]">
        {value}
      </p>
    </div>
  );
}
