import { useEffect, useState } from "react";
import ManagementShell from "../components/dashboardcomponent/ManagementShell";
import { SimpleTable } from "./Departments";
import { apiRequest } from "../lib/api";
import type { Department, Priority, Project, ProjectStatus } from "../types/crm";

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [form, setForm] = useState({ title: "", description: "", status: "PLANNING" as ProjectStatus, priority: "MEDIUM" as Priority, departmentId: "" });
  const [error, setError] = useState("");

  const loadData = async () => {
    const [projectResponse, departmentResponse] = await Promise.all([apiRequest<Project[]>("/projects"), apiRequest<Department[]>("/departments")]);
    setProjects(projectResponse.data ?? []);
    setDepartments(departmentResponse.data ?? []);
  };

  useEffect(() => {
    loadData().catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load projects"));
  }, []);

  const handleCreate = async () => {
    try {
      await apiRequest<Project>("/projects", { method: "POST", body: { ...form, departmentId: Number(form.departmentId) } });
      setForm({ title: "", description: "", status: "PLANNING", priority: "MEDIUM", departmentId: "" });
      await loadData();
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Unable to create project");
    }
  };

  return (
    <ManagementShell title="Projects" description="Create project workstreams and connect them to departments.">
      <div className="grid gap-4 border-b border-white/10 p-5 lg:grid-cols-6">
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Project title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.departmentId} onChange={(event) => setForm({ ...form, departmentId: event.target.value })}><option value="">Department</option>{departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}</select>
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as ProjectStatus })}><option value="PLANNING">Planning</option><option value="ACTIVE">Active</option><option value="COMPLETED">Completed</option><option value="ON_HOLD">On Hold</option></select>
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value as Priority })}><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option><option value="URGENT">Urgent</option></select>
        <button className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-500" onClick={handleCreate}>Add Project</button>
      </div>
      {error && <p className="border-b border-white/10 px-5 py-3 text-sm text-red-400">{error}</p>}
      <SimpleTable headers={["Title", "Department", "Status", "Priority", "Tasks"]} rows={projects.map((project) => [project.title, project.department.name, project.status, project.priority, String(project.tasks.length)])} />
    </ManagementShell>
  );
};

export default Projects;
