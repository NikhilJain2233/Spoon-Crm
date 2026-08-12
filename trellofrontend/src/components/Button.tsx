type Props = {
  text: string;
  Image: string;
};

function Button({ text, Image }: Props) {
  return (
    <button className="flex w-full items-center justify-center gap-3 rounded-md border border-white/20 py-2 text-base text-white transition hover:bg-white/10">
      <img src={Image} alt={text} className="h-6 w-6" />
      <span>{text}</span>
    </button>
  );
}

export default Button;
