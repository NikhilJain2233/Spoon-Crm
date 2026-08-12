type DividerProps = {
  text: string;
};

const Divider = ({ text }: DividerProps) => {
  return (
    <div className="flex items-center gap-3 text-sm text-slate-400">
      <span className="h-px flex-1 bg-slate-700" />
      <span>{text}</span>
      <span className="h-px flex-1 bg-slate-700" />
    </div>
  );
};

export default Divider;
