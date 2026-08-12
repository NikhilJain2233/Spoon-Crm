const metrics = [
  { label: "Overall Productivity", value: "85%", trend: "+ 12%" },
  { label: "Tasks Completed", value: "24 / 28", trend: "+ 8%" },
  { label: "On-time Delivery", value: "92%", trend: "+ 5%" },
  { label: "Quality Score", value: "4.6 / 5", trend: "+ 0.3" },
];

const projects = [
  { name: "CRM Dashboard", role: "Developer", progress: 75, tasks: "12 / 16", status: "In Progress" },
  { name: "Team Management", role: "Developer", progress: 60, tasks: "9 / 15", status: "In Progress" },
  { name: "API Integration", role: "Developer", progress: 90, tasks: "18 / 20", status: "Review" },
];

const EmployeeProfile = () => {
  return (
    <section className="rounded-xl border border-white/10 bg-[#111720]/90 p-5 shadow-2xl shadow-black/25">
      <div className="flex items-start gap-6">
        <div className="flex min-w-64 items-center gap-4">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-slate-100 to-slate-500 text-lg font-black text-slate-950">
            RS
            <span className="absolute bottom-1 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#111720] bg-emerald-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Rahul Sharma</h3>
            <p className="text-sm text-slate-400">Backend Developer</p>
            <p className="mt-2 flex items-center gap-2 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />Available
            </p>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-4 gap-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
              <p className="text-xs text-slate-400">{metric.label}</p>
              <p className="mt-2 text-2xl font-bold text-white">{metric.value} <span className="text-sm font-semibold text-emerald-400">{metric.trend}</span></p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-lg border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-slate-300">
            <tr className="border-b border-white/10">
              <th className="px-4 py-3 font-medium">Project Name</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Progress</th>
              <th className="px-4 py-3 font-medium">Tasks</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.name} className="border-b border-white/5 last:border-b-0">
                <td className="px-4 py-3 font-medium text-white">{project.name}</td>
                <td className="px-4 py-3 text-slate-300">{project.role}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-28 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-violet-500" style={{ width: `${project.progress}%` }} /></div>
                    <span className="text-white">{project.progress}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-300">{project.tasks}</td>
                <td className="px-4 py-3 text-slate-300">{project.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default EmployeeProfile;
