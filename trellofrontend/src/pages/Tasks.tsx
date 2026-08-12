import { useEffect, useState } from "react";
import ManagementShell from "../components/dashboardcomponent/ManagementShell";
import { SimpleTable } from "./Departments";
import { apiRequest } from "../lib/api";
import type { Employee, Priority, Project, Task, TaskStatus } from "../types/crm";

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState({ title: "", description: "", status: "TODO" as TaskStatus, priority: "MEDIUM" as Priority, projectId: "", assignedTo: "" });
  const [error, setError] = useState("");

  const loadData = async () => {
    const [taskResponse, projectResponse, employeeResponse] = await Promise.all([apiRequest<Task[]>("/tasks"), apiRequest<Project[]>("/projects"), apiRequest<Employee[]>("/employees")]);
    setTasks(taskResponse.data ?? []);
    setProjects(projectResponse.data ?? []);
    setEmployees(employeeResponse.data ?? []);
  };

  useEffect(() => {
    loadData().catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load tasks"));
  }, []);

  const handleCreate = async () => {
    try {
      await apiRequest<Task>("/tasks", { method: "POST", body: { ...form, projectId: Number(form.projectId), assignedTo: Number(form.assignedTo) } });
      setForm({ title: "", description: "", status: "TODO", priority: "MEDIUM", projectId: "", assignedTo: "" });
      await loadData();
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Unable to create task");
    }
  };

  return (
    <ManagementShell title="Tasks" description="Assign work, monitor delivery status, and keep execution visible.">
      <div className="grid gap-4 border-b border-white/10 p-5 xl:grid-cols-7">
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Task title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.projectId} onChange={(event) => setForm({ ...form, projectId: event.target.value })}><option value="">Project</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select>
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.assignedTo} onChange={(event) => setForm({ ...form, assignedTo: event.target.value })}><option value="">Assignee</option>{employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.name}</option>)}</select>
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as TaskStatus })}><option value="TODO">Todo</option><option value="IN_PROGRESS">In Progress</option><option value="REVIEW">Review</option><option value="DONE">Done</option></select>
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value as Priority })}><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option><option value="URGENT">Urgent</option></select>
        <button className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-500" onClick={handleCreate}>Add Task</button>
      </div>
      {error && <p className="border-b border-white/10 px-5 py-3 text-sm text-red-400">{error}</p>}
      <SimpleTable headers={["Task", "Project", "Assignee", "Status", "Priority"]} rows={tasks.map((task) => [task.title, task.project.title, task.user.name, task.status, task.priority])} />
    </ManagementShell>
  );
};

export default Tasks;
