import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Mon", current: 60, previous: 40 },
  { day: "Tue", current: 75, previous: 55 },
  { day: "Wed", current: 72, previous: 45 },
  { day: "Thu", current: 86, previous: 65 },
  { day: "Fri", current: 81, previous: 63 },
  { day: "Sat", current: 74, previous: 52 },
  { day: "Sun", current: 88, previous: 61 },
];

const ProductivityChart = () => {
  return (
    <section className="rounded-xl border border-white/10 bg-[#111720]/90 p-6 shadow-2xl shadow-black/20">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">Team Productivity</h2>
        <div className="flex items-center gap-5 text-xs text-slate-300">
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-violet-500" />This Week</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-slate-600" />Last Week</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={245}>
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="#252b35" strokeDasharray="3 3" vertical={false} />
          <XAxis axisLine={{ stroke: "#2a303a" }} dataKey="day" tick={{ fill: "#cbd5e1", fontSize: 12 }} tickLine={false} />
          <YAxis axisLine={false} domain={[0, 100]} tick={{ fill: "#cbd5e1", fontSize: 12 }} tickFormatter={(value) => `${value}%`} tickLine={false} />
          <Tooltip contentStyle={{ backgroundColor: "#111720", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff" }} />
          <Line type="monotone" dataKey="current" stroke="#7c5cff" strokeWidth={4} dot={{ fill: "#7c5cff", r: 4, strokeWidth: 0 }} activeDot={{ r: 6, stroke: "#c4b5fd", strokeWidth: 2 }} />
          <Line type="monotone" dataKey="previous" stroke="#555b68" strokeWidth={3} dot={{ fill: "#555b68", r: 4, strokeWidth: 0 }} />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
};

export default ProductivityChart;
