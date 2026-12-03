
import StatusBadge from "./StatusBadge.jsx";

export default function MemberCard({ member, onSelect }) {
  const {
    name,
    role,
    city = "Kigali",
    skills = [],
    available = false,
  } = member;

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0F7] text-sm font-bold text-[#172B4D]">
            {initials}
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              {name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {role}
            </p>
          </div>
        </div>

        <StatusBadge available={available} />
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
        <span>📍</span>
        <span>{city}</span>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Skills
        </h4>

        <div className="flex min-h-7 flex-wrap gap-2">
          {skills.length > 0 ? (
            skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-[#EAF0F7] px-3 py-1.5 text-xs font-medium text-[#24456B]"
              >
                {skill}
              </span>
            ))
          ) : (
            <span className="text-sm text-slate-400">
              No skills listed
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(member)}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#172B4D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#24456B] focus:outline-none focus:ring-2 focus:ring-[#58769B] focus:ring-offset-2"
      >
        View Profile →
      </button>
    </article>
  );
}
