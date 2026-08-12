type Props = {
  score?: number;
  completedTasks?: number;
  pendingTasks?: number;
  overdueTasks?: number;
};

const ProductivityGauge = ({ score = 0, completedTasks = 0, pendingTasks = 0, overdueTasks = 0 }: Props) => {
  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <section className="grid h-full grid-cols-[1.1fr_0.9fr] rounded-xl border border-white/10 bg-[#111720]/90 p-6 shadow-2xl shadow-black/20">
      <div className="flex items-center justify-center border-r border-white/10">
        <div className="relative h-56 w-56">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 180 180">
            <circle cx="90" cy="90" fill="none" r={radius} stroke="#2a303a" strokeLinecap="round" strokeWidth="18" />
            <circle cx="90" cy="90" fill="none" r={radius} stroke="url(#productivityGradient)" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" strokeWidth="18" />
            <defs>
              <linearGradient id="productivityGradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#675cff" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-black text-white">{score}%</p>
            <p className="mt-1 text-base font-semibold text-white">Productivity</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-7 pl-8">
        <Stat label="Completed Tasks" value={completedTasks} tone="text-emerald-400" />
        <Stat label="Pending Tasks" value={pendingTasks} tone="text-rose-400" />
        <Stat label="Overdue Tasks" value={overdueTasks} tone="text-rose-400" />
      </div>
    </section>
  );
};

const Stat = ({ label, value, tone }: { label: string; value: number; tone: string }) => (
  <div>
    <p className="text-xs text-slate-400">{label}</p>
    <p className="mt-2 text-2xl font-bold text-white">
      {value} <span className={`text-sm font-semibold ${tone}`}>tracked</span>
    </p>
  </div>
);

export default ProductivityGauge;
