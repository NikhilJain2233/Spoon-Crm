type Props = {
  placeholder: string;
  onClick: () => void;
};

function LoginButton({ placeholder, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="mt-4 flex w-full items-center justify-center gap-3 rounded-md border border-white/20 py-2 text-base text-white transition hover:bg-white/10"
    >
      {placeholder}
    </button>
  );
}

export default LoginButton;
