import { useEffect, useState } from "react";
import ManagementShell from "../components/dashboardcomponent/ManagementShell";
import { apiRequest } from "../lib/api";
import type { Department } from "../types/crm";

const Departments = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const loadDepartments = async () => {
    const response = await apiRequest<Department[]>("/departments");
    setDepartments(response.data ?? []);
  };

  useEffect(() => {
    loadDepartments().catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load departments"));
  }, []);

  const handleCreate = async () => {
    try {
      await apiRequest<Department>("/departments", { method: "POST", body: { name, description } });
      setName("");
      setDescription("");
      await loadDepartments();
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Unable to create department");
    }
  };

  return (
    <ManagementShell title="Departments" description="Create teams, track members, and keep project ownership organized.">
      <div className="grid gap-4 border-b border-white/10 p-5 md:grid-cols-[1fr_1.5fr_auto]">
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Department name" value={name} onChange={(event) => setName(event.target.value)} />
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Description" value={description} onChange={(event) => setDescription(event.target.value)} />
        <button className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-500" onClick={handleCreate}>Add Department</button>
      </div>
      {error && <p className="border-b border-white/10 px-5 py-3 text-sm text-red-400">{error}</p>}
      <SimpleTable headers={["Name", "Description", "Members", "Projects"]} rows={departments.map((department) => [department.name, department.description, String(department._count?.members ?? 0), String(department._count?.projects ?? 0)])} />
    </ManagementShell>
  );
};

export const SimpleTable = ({ headers, rows }: { headers: string[]; rows: string[][] }) => (
  <table className="w-full text-left text-sm">
    <thead className="text-xs uppercase text-slate-400">
      <tr className="border-b border-white/10">{headers.map((header) => <th key={header} className="px-5 py-4 font-semibold">{header}</th>)}</tr>
    </thead>
    <tbody>{rows.map((row) => <tr key={row.join("-")} className="border-b border-white/5 last:border-b-0">{row.map((cell) => <td key={cell} className="px-5 py-4 text-slate-300 first:font-semibold first:text-white">{cell}</td>)}</tr>)}</tbody>
  </table>
);

export default Departments;
