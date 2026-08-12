import type { ReactNode } from "react";

type Props = {
  title: string;
  description: string;
  children: ReactNode;
};

const ManagementShell = ({ title, description, children }: Props) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-white">{title}</h1>
        <p className="mt-2 text-base text-slate-400">{description}</p>
      </div>
      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#111720]/90 shadow-2xl shadow-black/20">
        {children}
      </section>
    </div>
  );
};

export default ManagementShell;
