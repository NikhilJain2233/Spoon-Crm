type Member = { name: string; role: string; productivity: number };

type Props = {
  title: string;
  members: number;
  projects: number;
  score: number;
  accent: "violet" | "pink" | "emerald" | "blue";
  people: Member[];
};

const accentClasses = {
  violet: { icon: "bg-violet-600", badge: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300" },
  pink: { icon: "bg-pink-600", badge: "border-amber-500/30 bg-amber-500/15 text-amber-300" },
  emerald: { icon: "bg-emerald-600", badge: "border-amber-500/30 bg-amber-500/15 text-amber-300" },
  blue: { icon: "bg-blue-600", badge: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300" },
};

const DepartmentCard = ({ title, members, projects, score, accent, people }: Props) => {
  const classes = accentClasses[accent];
  return (
    <article className="rounded-xl border border-white/10 bg-[#111720]/90 p-5 shadow-2xl shadow-black/20">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${classes.icon}`}>
            <span className="text-lg font-bold text-white">{title.charAt(0)}</span>
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">{title}</h2>
            <p className="text-xs text-slate-400">{members} Members - {projects} Projects</p>
          </div>
        </div>
        <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${classes.badge}`}>{score}%</span>
      </div>
      <div className="space-y-2">
        {people.map((person, index) => (
          <button key={person.name} className={["flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition", index === 0 ? "bg-white/8" : "hover:bg-white/5"].join(" ")}>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-slate-100 to-slate-500 text-xs font-bold text-slate-950">
                {person.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{person.name}</p>
                <p className="text-xs text-slate-400">{person.role}</p>
              </div>
            </div>
            <span className={["text-sm font-bold", person.productivity >= 75 ? "text-emerald-400" : person.productivity >= 68 ? "text-amber-400" : "text-orange-400"].join(" ")}>
              {person.productivity}%
            </span>
          </button>
        ))}
      </div>
      <button className="mt-5 text-sm font-semibold text-violet-400 transition hover:text-violet-300">View all members -&gt;</button>
    </article>
  );
};

export default DepartmentCard;
