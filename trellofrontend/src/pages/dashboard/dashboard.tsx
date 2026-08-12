import { useEffect, useState } from "react";
import DepartmentCard from "../../components/dashboardcomponent/DepartmentCard";
import DashboardHeader from "../../components/dashboardcomponent/DashboardHeader";
import EmployeeProfile from "../../components/dashboardcomponent/EmployeeProfile";
import ProductivityChart from "../../components/dashboardcomponent/ProductivityCharts";
import ProductivityGauge from "../../components/dashboardcomponent/gauge";
import { apiRequest } from "../../lib/api";

type DashboardSummary = {
  employees: number;
  departments: number;
  projects: number;
  tasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  productivity: number;
};

const departments = [
  {
    title: "Development",
    members: 12,
    projects: 8,
    score: 82,
    accent: "violet" as const,
    people: [
      { name: "Rahul Sharma", role: "Backend Developer", productivity: 85 },
      { name: "Priya Verma", role: "Frontend Developer", productivity: 78 },
      { name: "Aman Singh", role: "Full Stack Developer", productivity: 70 },
    ],
  },
  {
    title: "Design",
    members: 6,
    projects: 4,
    score: 76,
    accent: "pink" as const,
    people: [
      { name: "Neha Joshi", role: "UI/UX Designer", productivity: 80 },
      { name: "Karan Mehta", role: "Graphic Designer", productivity: 72 },
    ],
  },
  {
    title: "Marketing",
    members: 8,
    projects: 5,
    score: 68,
    accent: "emerald" as const,
    people: [
      { name: "Sneha Reddy", role: "Marketing Manager", productivity: 75 },
      { name: "Vikram Patel", role: "SEO Specialist", productivity: 65 },
    ],
  },
  {
    title: "Sales",
    members: 10,
    projects: 6,
    score: 88,
    accent: "blue" as const,
    people: [
      { name: "Arjun Nair", role: "Sales Manager", productivity: 90 },
      { name: "Pooja Sharma", role: "Sales Executive", productivity: 85 },
    ],
  },
];

const Dashboard = () => {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    apiRequest<DashboardSummary>("/dashboard")
      .then((response) => setSummary(response.data ?? null))
      .catch(() => setSummary(null));
  }, []);

  const cards = [
    { label: "Employees", value: summary?.employees ?? 0 },
    { label: "Departments", value: summary?.departments ?? 0 },
    { label: "Projects", value: summary?.projects ?? 0 },
    { label: "Tasks", value: summary?.tasks ?? 0 },
  ];

  return (
    <div className="space-y-6">
      <DashboardHeader />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl border border-white/10 bg-[#111720]/90 p-5 shadow-2xl shadow-black/20">
            <p className="text-sm text-slate-400">{card.label}</p>
            <p className="mt-2 text-3xl font-black text-white">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <ProductivityChart />
        <ProductivityGauge score={summary?.productivity} completedTasks={summary?.completedTasks} pendingTasks={summary?.pendingTasks} overdueTasks={summary?.overdueTasks} />
      </div>
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">Departments</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-4">
          {departments.map((department) => <DepartmentCard key={department.title} {...department} />)}
        </div>
      </section>
      <EmployeeProfile />
    </div>
  );
};

export default Dashboard;
