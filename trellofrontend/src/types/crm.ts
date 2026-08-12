export type Role = "ADMIN" | "MANAGER" | "EMPLOYEE";
export type ProjectStatus = "PLANNING" | "ACTIVE" | "COMPLETED" | "ON_HOLD";
export type TaskStatus = "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE";
export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type Department = {
  id: number;
  name: string;
  description: string;
  _count?: { members: number; projects: number };
};

export type Employee = {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: "PENDING" | "ACTIVE" | "SUSPENDED";
  departments: Array<{ isLead: boolean; department: Department }>;
};

export type Project = {
  id: number;
  title: string;
  description?: string;
  status: ProjectStatus;
  priority: Priority;
  deadline?: string;
  department: Pick<Department, "id" | "name">;
  members: Array<{ user: Pick<Employee, "id" | "name" | "email" | "role"> }>;
  tasks: Array<{ id: number; title: string; status: TaskStatus; priority: Priority; deadline?: string }>;
};

export type Task = {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  deadline?: string;
  user: Pick<Employee, "id" | "name" | "email" | "role">;
  project: { id: number; title: string; status: ProjectStatus; department: Pick<Department, "id" | "name"> };
};
