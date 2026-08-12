import type { ChangeEvent } from "react";

type Props = {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

function Input({ label, placeholder, type = "text", value, onChange }: Props) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label className="text-base font-medium text-white">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-5 py-2 text-base text-white outline-none transition placeholder:text-sm placeholder:text-zinc-500 focus:border-white"
      />
    </div>
  );
}

export default Input;
