import { useEffect, useState } from "react";
import ManagementShell from "../components/dashboardcomponent/ManagementShell";
import { SimpleTable } from "./Departments";
import { apiRequest } from "../lib/api";
import type { Department, Employee, Role } from "../types/crm";

const Employees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "EMPLOYEE" as Exclude<Role, "ADMIN">, departmentId: "" });
  const [error, setError] = useState("");

  const loadData = async () => {
    const [employeeResponse, departmentResponse] = await Promise.all([apiRequest<Employee[]>("/employees"), apiRequest<Department[]>("/departments")]);
    setEmployees(employeeResponse.data ?? []);
    setDepartments(departmentResponse.data ?? []);
  };

  useEffect(() => {
    loadData().catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load employees"));
  }, []);

  const handleCreate = async () => {
    try {
      await apiRequest<Employee>("/employees", { method: "POST", body: { ...form, departmentId: Number(form.departmentId) } });
      setForm({ name: "", email: "", password: "", role: "EMPLOYEE", departmentId: "" });
      await loadData();
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Unable to create employee");
    }
  };

  return (
    <ManagementShell title="Employees" description="Manage people, roles, and department assignments.">
      <div className="grid gap-4 border-b border-white/10 p-5 lg:grid-cols-6">
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <input className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none" placeholder="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as Exclude<Role, "ADMIN"> })}><option value="EMPLOYEE">Employee</option><option value="MANAGER">Manager</option></select>
        <select className="rounded-lg border border-white/10 bg-[#111720] px-4 py-3 text-sm text-white outline-none" value={form.departmentId} onChange={(event) => setForm({ ...form, departmentId: event.target.value })}><option value="">Department</option>{departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}</select>
        <button className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-500" onClick={handleCreate}>Add Employee</button>
      </div>
      {error && <p className="border-b border-white/10 px-5 py-3 text-sm text-red-400">{error}</p>}
      <SimpleTable headers={["Name", "Email", "Role", "Department", "Status"]} rows={employees.map((employee) => [employee.name, employee.email, employee.role, employee.departments[0]?.department.name ?? "Unassigned", employee.status])} />
    </ManagementShell>
  );
};

export default Employees;
